# VidSigma Backend (Flask)

Production-ready Flask backend for VidSigma, an AI-powered YouTube video summarizer.

## Features

- Extracts YouTube transcripts using `youtube-transcript-api`
- Summarizes transcripts using Groq (default) or Google Gemini
- Secure API key loading from `.env`
- CORS enabled for React frontend origins:
  - `http://localhost:3000`
  - `http://localhost:5173`
- Structured JSON responses with clear error messages

## API

### GET /

Health check endpoint.

Response:

```text
VidSigma Backend Running
```

### POST /summarize

Request body:

```json
{
  "url": "https://youtube.com/..."
}
```

Success response:

```json
{
  "status": "success",
  "video_id": "abc123def45",
  "summary": "Structured summary text..."
}
```

Error response:

```json
{
  "status": "error",
  "message": "Error description"
}
```

## Setup

1. Create and activate a Python virtual environment.
2. Install dependencies:

```bash
pip install -r requirements.txt
```

3. Create `.env` from `.env.example` and set your API keys:

```env
SUMMARY_PROVIDER=auto
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=llama-3.3-70b-versatile

# Optional Gemini fallback
API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-2.0-flash
PORT=5000
```

Provider behavior:

- `SUMMARY_PROVIDER=auto`: uses Groq if `GROQ_API_KEY` exists, otherwise Gemini.
- `SUMMARY_PROVIDER=groq`: force Groq.
- `SUMMARY_PROVIDER=gemini`: force Gemini.

## Run (Development)

```bash
flask --app app run --host 0.0.0.0 --port 5000
```

Or:

```bash
python app.py
```

## Run (Production)

```bash
gunicorn --bind 0.0.0.0:5000 wsgi:app
```

## React Frontend Integration

Use this fetch call from your React app:

```javascript
async function summarizeVideo(url) {
  const response = await fetch("http://localhost:5000/summarize", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ url })
  });

  const data = await response.json();
  return data;
}
```

## Notes

- Never hardcode API keys.
- Keep `.env` out of version control.
- Some videos do not provide transcripts and will return an error.
