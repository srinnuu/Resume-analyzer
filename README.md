# Resume Analyzer (DeepKlarity Assignment)

A full-stack web application to upload resumes (PDF), analyze using Google Gemini (or a local heuristic fallback), store structured data in PostgreSQL, and view past analyses.

## Tech
- Frontend: React (Create React App), Axios
- Backend: Node.js, Express, Multer, pdf-parse
- DB: PostgreSQL (JSONB)
- AI: Google Gemini (optional)

## Monorepo Structure
```
resume-analyzer/
  backend/
  frontend/
  sample_data/
  screenshots/
```

## Quick Start

### 1) Database
Create a Postgres DB (default name: `resume_analyzer`). Update `backend/.env` from `.env.example`.

```bash
createdb resume_analyzer
cd backend
cp .env.example .env
npm install
npm run init:db
npm start
```

### 2) Frontend
```bash
cd ../frontend
npm install
# echo REACT_APP_API_BASE_URL=http://localhost:4000/api > .env
npm start
```

### 3) Usage
- Open the frontend (default: http://localhost:3000)
- Upload a PDF on **Live Analysis** tab
- See parsed details + AI feedback
- Check **Historical Viewer** to browse previous analyses and open **Details**

> Works **without** a Gemini API key using a rule-based fallback. Add your Gemini key in `backend/.env` to enable true LLM parsing.

## API
- `POST /api/analyze` (multipart/form-data, field: `file`)
- `GET /api/resumes`
- `GET /api/resumes/:id`

## Sample Data & Screenshots
- Put some PDF resumes in `sample_data/` for testing.
- Add UI screenshots in `screenshots/`:
  - upload-tab.png
  - results-view.png
  - history-table.png
  - details-modal.png

## Notes
- Ensure CORS is open between frontend and backend in dev.
- The backend validates PDFs and max size 10MB.
- JSONB keeps the full AI output for flexible rendering.
