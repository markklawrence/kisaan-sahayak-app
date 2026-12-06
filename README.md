# Kisaan Sahayak
**Intelligent Farmer Guidance Platform**

A fresh full-stack agricultural assistance application built with React + TypeScript and FastAPI. It includes farmer authentication, farm and crop records, explainable crop recommendations, soil interpretation, weather integration, mandi-price provider scaffolding, schemes directory, reminders, and an AI assistant with a local FAQ fallback.

## Technology
- Frontend: React, TypeScript, Vite, Tailwind CSS, React Router, TanStack Query, Recharts, Lucide
- Backend: Python, FastAPI, SQLAlchemy, Pydantic, JWT
- Database: SQLite for zero-setup local development; PostgreSQL supported through `DATABASE_URL`
- Weather: Open-Meteo (no API key normally required)
- AI: Optional OpenAI-compatible provider; local FAQ fallback works without a key

## Requirements
- Node.js 18+
- Python 3.11+
- Optional: Docker Desktop for PostgreSQL

## Quick start (Windows PowerShell)

### 1. Backend
```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
uvicorn app.main:app --reload
```
API: http://127.0.0.1:8000  
Swagger docs: http://127.0.0.1:8000/docs

The default local database is SQLite and is created automatically. The demo endpoint `/api/v1/demo/seed` can add clearly-labelled demonstration content.

### 2. Frontend (new terminal)
```powershell
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```
Open the URL printed by Vite (usually http://localhost:5173).

### Demo account
Register using the Sign in / Register screen. The backend creates a normal user account. No preconfigured password is included.

## PostgreSQL (optional)
```powershell
docker compose up -d db
```
Then set `DATABASE_URL` in `backend/.env`:
```env
DATABASE_URL=postgresql+psycopg://kisaan:kisaan_dev_password@localhost:5432/kisaan
```
Restart the backend. For a real deployment, replace the development database password and use managed secrets.

## Environment variables
See `backend/.env.example` and `frontend/.env.example`. Never commit `.env` files or API keys.

## Data integrity and limitations
- Crop advisory and soil interpretation are transparent rule-based educational tools, not ML predictions or laboratory diagnoses.
- Weather uses Open-Meteo when a location can be geocoded. If unavailable, the UI reports an error rather than inventing live conditions.
- Mandi prices are only shown when configured provider data is available. The project does not fabricate current prices.
- Government scheme entries are starter references. Verify current eligibility, benefits, and links against official government sources before relying on them.
- The AI assistant uses a small local FAQ fallback when no provider is configured. It clearly identifies fallback mode.
- This is an educational project, not a substitute for local agricultural extension advice.

## Tests
Backend:
```powershell
cd backend
pytest
```
Frontend:
```powershell
cd frontend
npm test
npm run build
```

## Project structure
```text
kisaan-sahayak/
├── backend/
│   ├── app/
│   │   ├── api/routes/
│   │   ├── core/
│   │   ├── db/
│   │   ├── models/
│   │   ├── schemas/
│   │   └── services/
│   └── tests/
├── frontend/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       └── types/
├── docker-compose.yml
└── README.md
```

## GitHub publishing
Review `git status`, confirm `.env` is not staged, then:
```bash
git add .
git commit -m "Build Kisaan Sahayak full-stack platform"
git push origin main
```
Do not force-push over existing history without reviewing it first.
