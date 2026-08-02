# 🌾 AgriAdvisor

**AI-assisted crop and market advisory for farmers, built on real meteorological, soil, and market data.**

AgriAdvisor takes a farm's location, pulls live soil and weather data, recommends the best crop to plant using a trained ML model, finds the market with the best net return after transport cost, and uses an LLM to explain *why* — in plain language, grounded in the computed numbers rather than generated from scratch.

> **Status:** In active development — MVP scope locked, see [Roadmap](#roadmap--scope) below.

---

## Why this project

Most "AI + weather" demo projects either fake their data or let an LLM freestyle a recommendation with no grounding. AgriAdvisor is built the other way around:

- **Every input is real.** Soil data from ISRIC SoilGrids, weather from Open-Meteo, market prices from India's Agmarknet — no synthetic or hardcoded values.
- **ML recommends, AI explains.** A trained classifier makes the crop recommendation; the LLM is only ever shown the model's *output* (never raw data) and its job is to explain the reasoning and suggest this week's actions — not to invent a recommendation.
- **Data architecture is intentional.** Raw ingested data (soil/weather/price snapshots) is kept physically separate from derived analytical data (recommendations, insights), which is what makes the SQL analytics layer meaningful rather than decorative.

Full architecture, schema, and API design decisions are documented in [`docs/architecture.md`](docs/architecture.md).

---

## Tech stack

| Layer | Technology |
|---|---|
| Backend | Python, FastAPI, SQLAlchemy, Alembic |
| Database | PostgreSQL |
| Auth | JWT (access + refresh tokens), bcrypt |
| ML | scikit-learn (Random Forest crop classifier) |
| AI | OpenAI / Gemini API, structured JSON output, response caching |
| Frontend | React, TypeScript, Vite, TanStack Query, Recharts |
| External data | Open-Meteo API, ISRIC SoilGrids API, Agmarknet (data.gov.in) |
| Infra | Docker Compose, deployed on Render/Railway (API+DB) + Vercel (frontend) |

---

## Features (MVP scope)

- 🔐 JWT-based signup/login
- 📍 One-time onboarding: geolocation → auto-fetch soil + weather for that exact coordinate
- 🌱 ML-driven top-3 crop recommendations with confidence scores
- 💰 Market comparison: net price (mandi price − estimated transport cost) across nearby markets
- 🤖 LLM-generated, plain-language explanation of the recommendation and this week's action items — cached to avoid redundant API calls
- 📊 Interactive dashboard: soil profile radar chart, weather trend chart, market comparison chart
- 📈 One SQL analytics endpoint using CTEs + window functions, ranking crop recommendation performance over time

## Roadmap / scope

This MVP intentionally supports **one user → one farm** and excludes multi-farm switching, live logistics APIs, admin roles, real-time polling, and RAG — all scoped out to ship a polished, complete product in 7–10 days rather than a half-built larger one. See [`docs/architecture.md`](docs/architecture.md#6-whats-deliberately-excluded-put-this-in-the-readme-not-the-code) for the full list and reasoning.

---

## Project structure

```
agriadvisor/
├── backend/
│   ├── app/
│   │   ├── models/        # SQLAlchemy ORM models
│   │   ├── schemas/       # Pydantic request/response DTOs
│   │   ├── routers/       # Thin FastAPI route handlers
│   │   ├── services/      # Business logic: ingestion, ML inference, market calc, LLM calls
│   │   ├── core/          # Security (JWT), custom exceptions
│   │   └── ml/            # Training script + serialized model
│   ├── scripts/           # One-off scripts (market seeding, historical backfill)
│   └── alembic/           # Database migrations
├── frontend/
│   └── src/
│       ├── api/           # Typed API client functions
│       ├── pages/         # Route-level views
│       ├── components/    # Charts, cards, layout
│       └── hooks/         # React Query hooks
├── docs/
│   └── architecture.md    # Full architecture, schema, and API design reference
└── docker-compose.yml
```

---

## Getting started

### Prerequisites
- Python 3.11+
- Node.js 20+
- PostgreSQL 15+ (or use the provided Docker Compose setup)
- API keys: [OpenAI](https://platform.openai.com) or [Gemini](https://ai.google.dev), and a free [data.gov.in](https://data.gov.in) key for Agmarknet

### Local setup (Docker Compose)

```bash
git clone https://github.com/<your-username>/agriadvisor.git
cd agriadvisor
cp backend/.env.example backend/.env   # fill in DB URL, JWT secret, LLM API key
docker compose up --build
```

- Backend API: `http://localhost:8000` (interactive docs at `/docs`)
- Frontend: `http://localhost:5173`

### Manual setup (without Docker)

```bash
# Backend
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
alembic upgrade head
python scripts/seed_markets.py
uvicorn app.main:app --reload

# Frontend (new terminal)
cd frontend
npm install
npm run dev
```

---

## API overview

Full endpoint list and request/response contracts are in [`docs/architecture.md`](docs/architecture.md#4-api-design). Once running locally, interactive OpenAPI docs are available at `http://localhost:8000/docs`.

---

## Architecture

See [`docs/architecture.md`](docs/architecture.md) for the full system diagram, database schema (with DDL), API design rationale, and the SQL used in the analytics endpoint.

---

## License

MIT
