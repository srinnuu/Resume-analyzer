# Resume Analyzer - Backend (Node.js + Express + PostgreSQL)

## Setup
1. Copy `.env.example` to `.env` and update values:
```
PORT=4000
DATABASE_URL=postgres://postgres:postgres@localhost:5432/resume_analyzer
GEMINI_API_KEY= # optional
GEMINI_MODEL=gemini-1.5-flash
```
2. Install & run:
```bash
cd backend
npm install
npm run init:db
npm start
```
If `GEMINI_API_KEY` is not set, the API will use a **local heuristic** parser so you can still test end-to-end.

## API
- `POST /api/analyze` (multipart/form-data, field: `file`)
- `GET /api/resumes`
- `GET /api/resumes/:id`
