# 🌾 Kisaan Sahayak
### Intelligent Farmer Guidance Platform

**Kisaan Sahayak** is a full-stack agricultural assistance platform designed to help farmers make informed decisions through crop advisory, weather updates, soil interpretation, mandi-price information, government schemes, and AI-assisted support.

<p align="center">
  <a href="https://kisaan-sahayak-app-phtd.vercel.app/">Live Demo</a> •
  <a href="https://kisaan-sahayak-app.onrender.com/docs">API Documentation</a> •
  <a href="https://github.com/markklawrence/kisaan-sahayak-app">GitHub Repository</a>
</p>

---

## 📌 Overview

Farmers often need to access multiple sources for information about crop selection, soil conditions, weather, market prices, and government assistance.

Kisaan Sahayak brings these essential resources together in one platform, providing an accessible interface for agricultural guidance and farm-related planning.

## ✨ Key Features

### 🔐 1. User Authentication
- User registration and login.
- JWT-based authentication.
- Secure password hashing.
- Protected application access.

### 🌾 2. Intelligent Crop Advisory
- Explore crop recommendations using agricultural inputs.
- Rule-based crop suitability guidance.
- Understand the reasoning behind suggested crops.

### 🌦️ 3. Weather Information
- Retrieve weather information for selected locations.
- Integration with the Open-Meteo API.
- Weather information to support farming decisions.

### 🧪 4. Soil Interpretation
- Submit soil-related information.
- Interpret available soil characteristics.
- Receive understandable agricultural guidance.

### 📈 5. Mandi Prices
- Agricultural market-price information interface.
- Commodity and market data organization.
- Designed for integration with live market-price providers.

### 🏛️ 6. Government Schemes
- Browse agricultural government schemes.
- Explore scheme descriptions, benefits, and eligibility information where available.
- Centralized access to scheme references.

### 📅 7. Reminders & Calendar
- Create and manage farming-related reminders.
- Organize important activities by date.
- Support agricultural task planning.

### 🤖 8. AI-Assisted Farmer Support
- Ask agriculture-related questions.
- Optional integration with an OpenAI-compatible AI provider.
- Local FAQ fallback when an external provider is not configured.

### 📊 9. Farmer Dashboard
- Centralized application dashboard.
- Organized access to agricultural modules.
- Convenient navigation between platform features.

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| UI & Styling | Tailwind CSS, shadcn/ui |
| Data & Routing | TanStack Query, React Router |
| Backend | Python, FastAPI |
| ORM & Validation | SQLAlchemy, Pydantic |
| Authentication | JWT, Passlib, bcrypt |
| Database | SQLite, PostgreSQL |
| External API | Open-Meteo |
| Deployment | Vercel, Render |

---

## 🏗️ System Architecture

The application follows a decoupled frontend-backend architecture.

```mermaid
flowchart TD
    A["User"] --> B["React + TypeScript Frontend"]
    B --> C["FastAPI Backend"]
    C --> D["Authentication"]
    C --> E["Agricultural Services"]
    C --> F["AI Assistant"]
    C --> G["External APIs"]
    C --> H["SQLAlchemy ORM"]
    H --> I[("PostgreSQL / SQLite")]
    E --> J["Crop Advisory"]
    E --> K["Soil Interpretation"]
    E --> L["Mandi Prices"]
    E --> M["Schemes & Reminders"]
```

---

## 📁 Project Structure

```text
kisaan-sahayak-app/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── db/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── main.py
│   ├── tests/
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── ...
│   ├── package.json
│   └── .env.example
│
├── docker-compose.yml
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Python 3.12
- Node.js and npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/markklawrence/kisaan-sahayak-app.git
cd kisaan-sahayak-app
```

### 2. Start the backend

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
uvicorn app.main:app --reload
```

Backend: `http://127.0.0.1:8000`

### 3. Start the frontend

Open a separate terminal:

```powershell
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```

Frontend: `http://localhost:5173`

Configure the frontend API URL in `frontend/.env`:

```env
VITE_API_URL=http://127.0.0.1:8000/api/v1
```

---

## ⚙️ Environment Variables

### Backend (`backend/.env`)

| Variable | Description |
|---|---|
| `SECRET_KEY` | Authentication secret |
| `DATABASE_URL` | Database connection |
| `CORS_ORIGINS` | Allowed frontend origins |
| `AI_PROVIDER` | AI provider or local mode |
| `AI_API_KEY` | Optional AI API key |
| `AI_MODEL` | Optional model name |
| `AI_BASE_URL` | Optional AI endpoint |

Never commit real credentials or `.env` files.

---

## 🔌 API Documentation

FastAPI provides interactive API documentation:

- **Swagger UI:** `/docs`
- **ReDoc:** `/redoc`
- **Health Check:** `/health`

Production API: https://kisaan-sahayak-app.onrender.com

---

## ☁️ Deployment

| Component | Platform | Configuration |
|---|---|---|
| Frontend | Vercel | React/Vite, root: `frontend` |
| Backend | Render | FastAPI, root: `backend` |
| Database | Render PostgreSQL | Configured through `DATABASE_URL` |

**Live Application:** https://kisaan-sahayak-app-phtd.vercel.app/

**Backend API:** https://kisaan-sahayak-app.onrender.com/

---

## ⚠️ Current Implementation Notes

- Crop advisory currently uses rule-based guidance, not a trained ML model.
- Soil interpretation is educational and does not replace laboratory testing.
- Live mandi prices require a configured data provider.
- AI support uses local FAQ fallback unless an external provider is configured.
- Weather information depends on external API availability.
- Government scheme details should be verified through official sources.

---

## 🔮 Future Enhancements

- Live mandi-price API integration.
- Advanced AI-powered agricultural recommendations.
- Regional language support.
- Crop disease detection using image analysis.
- Improved soil analytics.
- Weather alerts and notifications.
- Personalized crop and farm management recommendations.

---

## 🤝 Contributing

Contributions and suggestions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make and test your changes.
4. Submit a pull request.

---

## 👨‍💻 Project Information

**Kisaan Sahayak — Intelligent Farmer Guidance Platform**

Built with React, TypeScript, Python, FastAPI, SQLAlchemy, and PostgreSQL.

*Making agricultural information more accessible through technology.* 🌱
