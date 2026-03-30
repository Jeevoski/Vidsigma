
  # Convert Figma to React Code

  This is a code bundle for Convert Figma to React Code. The original project is available at https://www.figma.com/design/gABRiIqfMXOoWTSONY5JWI/Convert-Figma-to-React-Code.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.

  ## VidSigma Backend (Flask)

  The backend lives in `backend/` and provides YouTube transcript summarization via Gemini.

  ### Backend setup

  1. Open a terminal in `backend/`.
  2. Create and activate a virtual environment.
  3. Install packages:

  ```bash
  pip install -r requirements.txt
  ```

  4. Create `.env` from `.env.example` and set your key:

  ```env
  API_KEY=your_api_key_here
  GEMINI_MODEL=gemini-1.5-flash
  PORT=5000
  ```

  ### Run backend

  ```bash
  python app.py
  ```

  Server URL: `http://localhost:5000`

  ### Frontend integration

  The backend enables CORS for:

  - `http://localhost:3000`
  - `http://localhost:5173`

  Use this fetch call in React:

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
  