import logging
import os
import re
from urllib.parse import parse_qs, urlparse
import requests

from dotenv import load_dotenv
from flask import Flask, jsonify, request
from flask_cors import CORS
import google.generativeai as genai
from google.api_core import exceptions as google_exceptions
from youtube_transcript_api import (
    NoTranscriptFound,
    TranscriptsDisabled,
    VideoUnavailable,
    YouTubeTranscriptApi,
)

try:
    from youtube_transcript_api.proxies import GenericProxyConfig, WebshareProxyConfig
except ImportError:
    GenericProxyConfig = None
    WebshareProxyConfig = None

load_dotenv()

DEFAULT_ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://localhost:5173",
    r"https://.*\.vercel\.app",
]

TRANSCRIPT_CHAR_LIMIT = 50000
DEFAULT_GEMINI_MODEL = "gemini-2.0-flash"
DEFAULT_GROQ_MODEL = "llama-3.3-70b-versatile"
DEFAULT_SUMMARY_PROVIDER = "auto"
FALLBACK_SENTENCE_COUNT = 6


class APIError(Exception):
    def __init__(self, message: str, status_code: int = 400) -> None:
        super().__init__(message)
        self.message = message
        self.status_code = status_code


def create_app() -> Flask:
    app = Flask(__name__)

    configured_origins = os.getenv("ALLOWED_ORIGINS", "")
    env_origins = [
        origin.strip() for origin in configured_origins.split(",") if origin.strip()
    ]
    allowed_origins = env_origins or DEFAULT_ALLOWED_ORIGINS

    CORS(
        app,
        resources={r"/*": {"origins": allowed_origins}},
        supports_credentials=False,
    )

    gemini_api_key = os.getenv("API_KEY")
    if gemini_api_key:
        genai.configure(api_key=gemini_api_key)

    configure_logging(app)
    register_routes(app)
    register_error_handlers(app)

    return app


def configure_logging(app: Flask) -> None:
    logging.basicConfig(
        level=logging.INFO,
        format="%(asctime)s %(levelname)s [%(name)s] %(message)s",
    )
    app.logger.setLevel(logging.INFO)


def register_routes(app: Flask) -> None:
    @app.get("/")
    def health_check():
        return "VidSigma Backend Running", 200

    @app.post("/summarize")
    def summarize_video():
        if not request.is_json:
            raise APIError("Request body must be valid JSON.", status_code=400)

        payload = request.get_json(silent=True) or {}
        url = str(payload.get("url", "")).strip()

        if not url:
            raise APIError("Missing required field: url", status_code=400)

        video_id = extract_video_id(url)
        transcript = fetch_transcript(video_id)

        if len(transcript) > TRANSCRIPT_CHAR_LIMIT:
            transcript = transcript[:TRANSCRIPT_CHAR_LIMIT]

        used_fallback = False
        try:
            summary = generate_summary(transcript)
        except APIError as error:
            if error.status_code == 429:
                summary = generate_extractive_fallback_summary(transcript)
                used_fallback = True
            else:
                raise

        response_payload = {
            "status": "success",
            "video_id": video_id,
            "summary": summary,
        }

        if used_fallback:
            response_payload["warning"] = (
                "Provider quota/rate limit reached. Returned a transcript-based fallback summary."
            )

        return (
            jsonify(response_payload),
            200,
        )


def register_error_handlers(app: Flask) -> None:
    @app.errorhandler(APIError)
    def handle_api_error(error: APIError):
        return jsonify({"status": "error", "message": error.message}), error.status_code

    @app.errorhandler(Exception)
    def handle_unexpected_error(error: Exception):
        app.logger.exception("Unhandled server error: %s", error)
        return jsonify({"status": "error", "message": "Internal server error"}), 500


def extract_video_id(url: str) -> str:
    parsed = urlparse(url)
    host = parsed.netloc.lower()

    if host in {"youtu.be", "www.youtu.be"}:
        candidate = parsed.path.lstrip("/")
        if candidate:
            return validate_video_id(candidate)

    if "youtube.com" in host:
        query_id = parse_qs(parsed.query).get("v", [""])[0]
        if query_id:
            return validate_video_id(query_id)

        path_parts = [part for part in parsed.path.split("/") if part]
        if len(path_parts) >= 2 and path_parts[0] in {"embed", "shorts", "live"}:
            return validate_video_id(path_parts[1])

    regex_match = re.search(r"(?:v=|/)([0-9A-Za-z_-]{11})(?:[?&/]|$)", url)
    if regex_match:
        return validate_video_id(regex_match.group(1))

    raise APIError("Invalid YouTube URL.", status_code=400)


def validate_video_id(video_id: str) -> str:
    normalized = video_id.strip()
    if re.fullmatch(r"[0-9A-Za-z_-]{11}", normalized):
        return normalized
    raise APIError("Invalid YouTube video ID.", status_code=400)


def create_transcript_api_client() -> YouTubeTranscriptApi:
    webshare_username = (os.getenv("YT_WEBSHARE_PROXY_USERNAME") or "").strip()
    webshare_password = (os.getenv("YT_WEBSHARE_PROXY_PASSWORD") or "").strip()
    http_proxy_url = (os.getenv("YT_PROXY_HTTP_URL") or "").strip()
    https_proxy_url = (os.getenv("YT_PROXY_HTTPS_URL") or "").strip()

    if webshare_username and webshare_password and WebshareProxyConfig:
        return YouTubeTranscriptApi(
            proxy_config=WebshareProxyConfig(
                proxy_username=webshare_username,
                proxy_password=webshare_password,
            )
        )

    if (http_proxy_url or https_proxy_url) and GenericProxyConfig:
        return YouTubeTranscriptApi(
            proxy_config=GenericProxyConfig(
                http_url=http_proxy_url or None,
                https_url=https_proxy_url or None,
            )
        )

    return YouTubeTranscriptApi()


def fetch_transcript(video_id: str) -> str:
    try:
        transcript_api = create_transcript_api_client()
        transcript_list = transcript_api.list(video_id)

        transcript = None
        try:
            transcript = transcript_list.find_transcript(["en", "en-US", "en-GB"])
        except NoTranscriptFound:
            try:
                transcript = transcript_list.find_generated_transcript(["en", "en-US", "en-GB"])
            except NoTranscriptFound:
                all_transcripts = list(transcript_list)
                if not all_transcripts:
                    raise APIError("No transcripts are available for this video.", status_code=404)
                transcript = all_transcripts[0]
                if transcript.language_code != "en" and transcript.is_translatable:
                    transcript = transcript.translate("en")

        transcript_items = transcript.fetch()
        text_parts = []

        for item in transcript_items:
            if isinstance(item, dict):
                text_parts.append(item.get("text", ""))
            else:
                text_parts.append(getattr(item, "text", ""))

        transcript_text = " ".join(text_parts).strip()
        if not transcript_text:
            raise APIError("Transcript is empty for this video.", status_code=404)

        return transcript_text

    except VideoUnavailable as error:
        raise APIError("Video is unavailable.", status_code=404) from error
    except TranscriptsDisabled as error:
        raise APIError("Transcripts are disabled for this video.", status_code=404) from error
    except NoTranscriptFound as error:
        raise APIError("No transcript found for this video.", status_code=404) from error
    except APIError:
        raise
    except Exception as error:
        error_message = str(error)
        normalized_message = error_message.lower()
        if "blocking requests from your ip" in normalized_message or "ipblocked" in normalized_message:
            raise APIError(
                "Failed to fetch transcript because YouTube blocked the server IP. "
                "Configure proxy env vars in Render: YT_PROXY_HTTP_URL and YT_PROXY_HTTPS_URL, "
                "or Webshare creds via YT_WEBSHARE_PROXY_USERNAME and YT_WEBSHARE_PROXY_PASSWORD.",
                status_code=502,
            ) from error

        raise APIError(f"Failed to fetch transcript: {error_message}", status_code=502) from error


def generate_extractive_fallback_summary(transcript: str) -> str:
    cleaned = re.sub(r"\s+", " ", transcript).strip()
    if not cleaned:
        raise APIError("Transcript is empty, fallback summary cannot be generated.", status_code=404)

    rough_segments = [
        segment.strip()
        for segment in re.split(r"(?<=[.!?])\s+|\n+|[♪|]+", cleaned)
        if segment.strip()
    ]

    compact_segments = []
    for segment in rough_segments:
        normalized = re.sub(r"\[[^\]]*\]", "", segment)
        normalized = re.sub(r"[^\w\s,.!?'-]", "", normalized)
        normalized = re.sub(r"\s+", " ", normalized).strip(" .,-")

        words = normalized.split()
        if len(words) < 6:
            continue
        if len(words) > 28:
            normalized = " ".join(words[:28]) + "..."

        lower = normalized.lower()
        if lower not in {item.lower() for item in compact_segments}:
            compact_segments.append(normalized)

        if len(compact_segments) >= 20:
            break

    if not compact_segments:
        words = cleaned.split()
        compact_segments = [" ".join(words[:28]) + ("..." if len(words) > 28 else "")]

    points = compact_segments[:FALLBACK_SENTENCE_COUNT]
    bullet_points = "\n".join(f"- {point}" for point in points)

    return (
        "Overview\n"
        "Generated from transcript using local fallback because Gemini quota is currently exhausted.\n\n"
        "Key Points\n"
        f"{bullet_points}\n\n"
        "Actionable Insights\n"
        "- Retry later after quota resets or enable billing for richer AI summaries.\n"
        "- Keep using videos with available transcripts for best results.\n\n"
        "Conclusion\n"
        "This is a lightweight extractive summary. Full generative summary will resume when Gemini quota is available."
    )


def generate_summary(transcript: str) -> str:
    prompt = (
        "You are an expert video analyst. Produce a concise, structured summary in plain text with "
        "these headings exactly: Overview, Key Points, Actionable Insights, and Conclusion. "
        "Use clear bullet points for Key Points and Actionable Insights.\n\n"
        f"Transcript:\n{transcript}"
    )

    provider = (os.getenv("SUMMARY_PROVIDER", DEFAULT_SUMMARY_PROVIDER) or DEFAULT_SUMMARY_PROVIDER).strip().lower()
    if provider == "auto":
        provider = "groq" if os.getenv("GROQ_API_KEY") else "gemini"

    if provider == "groq":
        return generate_summary_with_groq(prompt)
    if provider == "gemini":
        return generate_summary_with_gemini(prompt)

    raise APIError("Invalid SUMMARY_PROVIDER. Use 'auto', 'groq', or 'gemini'.", status_code=500)


def generate_summary_with_groq(prompt: str) -> str:
    groq_api_key = (os.getenv("GROQ_API_KEY") or "").strip()
    if not groq_api_key:
        raise APIError("Server is missing GROQ_API_KEY configuration.", status_code=500)

    model_name = os.getenv("GROQ_MODEL", DEFAULT_GROQ_MODEL)

    try:
        response = requests.post(
            "https://api.groq.com/openai/v1/chat/completions",
            headers={
                "Authorization": f"Bearer {groq_api_key}",
                "Content-Type": "application/json",
            },
            json={
                "model": model_name,
                "messages": [
                    {
                        "role": "system",
                        "content": "You create accurate, concise, structured video summaries.",
                    },
                    {
                        "role": "user",
                        "content": prompt,
                    },
                ],
                "temperature": 0.3,
                "max_tokens": 900,
            },
            timeout=60,
        )
    except requests.RequestException as error:
        raise APIError(f"Groq request failed: {error}", status_code=502) from error

    if response.status_code == 401:
        raise APIError("Invalid Groq API key. Update GROQ_API_KEY in backend/.env.", status_code=401)
    if response.status_code in {429, 503}:
        raise APIError("Groq quota/rate limit exceeded. Try again later.", status_code=429)
    if response.status_code >= 400:
        try:
            error_json = response.json()
            error_message = error_json.get("error", {}).get("message") or str(error_json)
        except ValueError:
            error_message = response.text
        raise APIError(f"Groq error: {error_message}", status_code=502)

    try:
        payload = response.json()
    except ValueError as error:
        raise APIError("Groq returned non-JSON response.", status_code=502) from error

    summary = (
        payload.get("choices", [{}])[0]
        .get("message", {})
        .get("content", "")
        .strip()
    )

    if not summary:
        raise APIError("Groq returned an empty summary.", status_code=502)

    return summary


def generate_summary_with_gemini(prompt: str) -> str:
    api_key = os.getenv("API_KEY")
    if not api_key:
        raise APIError("Server is missing API_KEY configuration for Gemini.", status_code=500)

    model_name = os.getenv("GEMINI_MODEL", DEFAULT_GEMINI_MODEL)

    try:
        model = genai.GenerativeModel(model_name=model_name)
        response = model.generate_content(
            prompt,
            generation_config={
                "temperature": 0.3,
                "max_output_tokens": 900,
            },
        )
    except google_exceptions.InvalidArgument as error:
        message = str(error)
        if "API key not valid" in message or "API_KEY_INVALID" in message:
            raise APIError("Invalid Gemini API key. Update API_KEY in backend/.env.", status_code=401) from error
        if "not found" in message.lower() and "generatecontent" in message.lower():
            fallback_model_name = "gemini-2.0-flash"
            if model_name != fallback_model_name:
                try:
                    fallback_model = genai.GenerativeModel(model_name=fallback_model_name)
                    response = fallback_model.generate_content(
                        prompt,
                        generation_config={
                            "temperature": 0.3,
                            "max_output_tokens": 900,
                        },
                    )
                except Exception as fallback_error:
                    raise APIError(
                        f"Configured model '{model_name}' is unavailable and fallback failed: {fallback_error}",
                        status_code=502,
                    ) from fallback_error
            else:
                raise APIError(f"Gemini rejected the request: {message}", status_code=502) from error
        raise APIError(f"Gemini rejected the request: {message}", status_code=502) from error
    except google_exceptions.PermissionDenied as error:
        raise APIError("Gemini permission denied for this API key/project.", status_code=403) from error
    except google_exceptions.ResourceExhausted as error:
        raise APIError("Gemini quota exceeded. Try again later or check billing.", status_code=429) from error
    except Exception as error:
        raise APIError(f"Gemini request failed: {error}", status_code=502) from error

    summary = getattr(response, "text", "") or ""
    summary = summary.strip()

    if not summary:
        raise APIError("Gemini returned an empty summary.", status_code=502)

    return summary


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.getenv("PORT", "5000")), debug=False)
