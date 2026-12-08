# Interviewly Frontend

Responsive Next.js frontend for the existing FastAPI interview simulator.

## Requirements

- Node.js 20.9 or later
- The FastAPI backend running at `http://localhost:8000` by default

## Setup

```powershell
cd frontend
npm install
Copy-Item .env.local.example .env.local
```

Set `NEXT_PUBLIC_API_URL` in `.env.local` if the backend is hosted elsewhere.

## Run

Start the backend first, then run:

```powershell
npm run dev
```

Open `http://localhost:3000`. To check types and production compilation, run
`npx tsc --noEmit` and `npm run build`.

## Testing

```powershell
npm test
npm run lint
```

## API and session notes

The UI uses the backend's existing authentication, question, interview, answer,
and result endpoints. It does not evaluate answers itself. The bearer token is
kept in `sessionStorage` because the current backend returns JWTs and does not
provide an HttpOnly-cookie login flow. It is cleared on logout and unauthorized
responses.

The backend returns aggregate result data but does not expose a route to list
answers for a completed interview. Detailed answer feedback is therefore shown
from responses held in the current browser session; if that session data is
gone, the UI explains that the backend does not provide those details.

Scores are the backend's rule-based keyword coverage and should not be read as
semantic understanding or guaranteed answer correctness.
