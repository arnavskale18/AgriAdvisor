# AgriAdvisor — Architecture & Design Reference

**Scope:** One user → one farm. Real APIs/datasets only. ML recommends, AI explains.
**Stack:** FastAPI · PostgreSQL · SQLAlchemy · React · JWT · Open-Meteo · SoilGrids · Agmarknet · LLM (OpenAI/Gemini)

---

## 1. System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                          React Frontend                          │
│  Onboarding (signup + geolocation) → Dashboard (charts + AI)     │
└───────────────────────────────┬───────────────────────────────────┘
                                 │ REST (JWT bearer)
┌───────────────────────────────▼───────────────────────────────────┐
│                          FastAPI Backend                           │
│  ┌───────────┐ ┌───────────┐ ┌───────────┐ ┌────────────────────┐ │
│  │  auth     │ │  farm     │ │ recommend │ │  analytics / ai    │ │
│  │  router   │ │  router   │ │  router   │ │  router            │ │
│  └───────────┘ └───────────┘ └───────────┘ └────────────────────┘ │
│         │              │             │                │            │
│  ┌──────▼──────────────▼─────────────▼────────────────▼─────────┐ │
│  │                     Service Layer                              │ │
│  │  auth_service · ingestion_service · ml_service ·               │ │
│  │  market_service · llm_service                                  │ │
│  └──────┬──────────────────────────────────────────────┬─────────┘ │
│         │                                               │           │
│  ┌──────▼──────┐                                 ┌──────▼───────┐  │
│  │ SQLAlchemy  │                                 │ External APIs │  │
│  │   Models    │                                 │ Open-Meteo    │  │
│  └──────┬──────┘                                 │ SoilGrids     │  │
│         │                                         │ Agmarknet     │  │
│  ┌──────▼──────┐                                 │ LLM API       │  │
│  │ PostgreSQL  │                                 └───────────────┘  │
│  └─────────────┘                                                    │
└──────────────────────────────────────────────────────────────────┘
```

**Data flow (onboarding → insight):**
1. User signs up, grants location → `POST /farm` creates the single farm row
2. `ingestion_service` fetches soil (SoilGrids) + weather (Open-Meteo) for that lat/lon → stored as snapshots
3. `ml_service` loads the trained classifier, scores it against the latest snapshot → top-3 crops stored in `crop_recommendation`
4. `market_service` computes net price (mandi price − transport cost) across seeded markets for the top crop → stored in `market_recommendation`
5. `llm_service` receives the ML + market output (never raw data) → returns structured explanation, cached in `ai_insight`
6. Frontend dashboard reads all of the above via REST, renders charts + AI panel

**Raw vs. analytical separation** (this is deliberate — it's your strongest "I understand data architecture" signal):
- **Raw/ingested layer:** `soil_snapshot`, `weather_snapshot`, `market_price`
- **Analytical/derived layer:** `crop_recommendation`, `market_recommendation`, `ai_insight`

---

## 2. Folder Structure

### Backend

```
backend/
├── app/
│   ├── main.py                     # FastAPI app instantiation, router mounting, CORS
│   ├── config.py                   # Settings via pydantic-settings (.env driven)
│   ├── database.py                 # SQLAlchemy engine, SessionLocal, Base, get_db dependency
│   │
│   ├── models/                     # SQLAlchemy ORM models (one file per table group)
│   │   ├── user.py
│   │   ├── farm.py
│   │   ├── snapshot.py             # SoilSnapshot, WeatherSnapshot
│   │   ├── recommendation.py       # CropRecommendation, MarketRecommendation
│   │   ├── market.py               # Market, MarketPrice
│   │   └── ai_insight.py
│   │
│   ├── schemas/                    # Pydantic request/response DTOs — NEVER reuse ORM models here
│   │   ├── auth.py
│   │   ├── farm.py
│   │   ├── recommendation.py
│   │   └── ai_insight.py
│   │
│   ├── routers/                    # Thin — validate input, call service, return schema
│   │   ├── auth.py
│   │   ├── farm.py
│   │   ├── recommend.py
│   │   ├── market.py
│   │   ├── analytics.py
│   │   └── insight.py
│   │
│   ├── services/                   # All real logic lives here, not in routers
│   │   ├── auth_service.py         # password hashing, JWT issue/verify
│   │   ├── ingestion_service.py    # SoilGrids + Open-Meteo clients
│   │   ├── ml_service.py           # model load, inference
│   │   ├── market_service.py       # distance calc, transport cost, net price
│   │   └── llm_service.py          # prompt construction, structured output parsing, caching
│   │
│   ├── core/
│   │   ├── security.py             # JWT encode/decode, password context, get_current_user dependency
│   │   └── exceptions.py           # custom HTTPException subclasses
│   │
│   └── ml/
│       ├── train.py                # one-off training script (run locally, not at request time)
│       ├── model.pkl               # serialized trained classifier
│       └── feature_config.py       # feature order/encoding, shared by train.py and ml_service.py
│
├── scripts/
│   ├── seed_markets.py             # one-time: populate market table with ~30-50 real mandis
│   └── backfill_snapshots.py       # optional: backfill historical soil/weather for analytics depth
│
├── alembic/                        # migrations
├── tests/
├── requirements.txt
├── Dockerfile
└── .env.example
```

### Frontend

```
frontend/
├── src/
│   ├── main.tsx
│   ├── App.tsx                     # router setup, auth guard
│   │
│   ├── api/
│   │   ├── client.ts                # axios instance, JWT interceptor, refresh logic
│   │   ├── auth.ts
│   │   ├── farm.ts
│   │   └── insight.ts
│   │
│   ├── pages/
│   │   ├── Login.tsx
│   │   ├── Signup.tsx
│   │   ├── Onboarding.tsx           # location capture → create farm
│   │   └── Dashboard.tsx
│   │
│   ├── components/
│   │   ├── charts/
│   │   │   ├── SoilRadarChart.tsx
│   │   │   ├── WeatherTrendChart.tsx
│   │   │   └── MarketComparisonChart.tsx
│   │   ├── CropRecommendationCard.tsx
│   │   ├── AiInsightPanel.tsx
│   │   └── layout/
│   │       ├── Navbar.tsx
│   │       └── ProtectedRoute.tsx
│   │
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   └── useFarmData.ts           # React Query hooks wrapping api/ calls
│   │
│   └── types/
│       └── index.ts                 # shared TS interfaces mirroring backend schemas
│
├── package.json
├── vite.config.ts
└── Dockerfile
```

**Rule of thumb enforced by this layout:** routers stay thin (parse → call service → return); all business logic, external calls, and computation live in `services/`. This is what lets you say in an interview "the service layer is fully testable independent of HTTP" — and it's true.

---

## 3. Database Schema (DDL)

```sql
CREATE TABLE users (
    id              SERIAL PRIMARY KEY,
    email           VARCHAR(255) UNIQUE NOT NULL,
    hashed_password VARCHAR(255) NOT NULL,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE farm (
    id              SERIAL PRIMARY KEY,
    user_id         INTEGER UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE, -- UNIQUE enforces 1:1
    name            VARCHAR(255) NOT NULL,
    lat             NUMERIC(9,6) NOT NULL,
    lon             NUMERIC(9,6) NOT NULL,
    area_hectares   NUMERIC(10,2),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- RAW / INGESTED LAYER -------------------------------------------

CREATE TABLE soil_snapshot (
    id              SERIAL PRIMARY KEY,
    farm_id         INTEGER NOT NULL REFERENCES farm(id) ON DELETE CASCADE,
    ph              NUMERIC(4,2),
    nitrogen        NUMERIC(6,2),
    phosphorus      NUMERIC(6,2),
    potassium       NUMERIC(6,2),
    organic_carbon  NUMERIC(6,2),
    fetched_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_soil_snapshot_farm_fetched ON soil_snapshot(farm_id, fetched_at DESC);

CREATE TABLE weather_snapshot (
    id              SERIAL PRIMARY KEY,
    farm_id         INTEGER NOT NULL REFERENCES farm(id) ON DELETE CASCADE,
    date            DATE NOT NULL,
    temp_avg        NUMERIC(5,2),
    rainfall_mm     NUMERIC(6,2),
    humidity_pct    NUMERIC(5,2),
    source          VARCHAR(50) NOT NULL DEFAULT 'open-meteo',
    UNIQUE(farm_id, date)
);
CREATE INDEX idx_weather_snapshot_farm_date ON weather_snapshot(farm_id, date DESC);

CREATE TABLE market (
    id              SERIAL PRIMARY KEY,
    name            VARCHAR(255) NOT NULL,
    lat             NUMERIC(9,6) NOT NULL,
    lon             NUMERIC(9,6) NOT NULL,
    state           VARCHAR(100)
);

CREATE TABLE market_price (
    id              SERIAL PRIMARY KEY,
    market_id       INTEGER NOT NULL REFERENCES market(id) ON DELETE CASCADE,
    commodity       VARCHAR(100) NOT NULL,
    price_per_quintal NUMERIC(10,2) NOT NULL,
    date            DATE NOT NULL,
    UNIQUE(market_id, commodity, date)
);
CREATE INDEX idx_market_price_commodity_date ON market_price(commodity, date DESC);

-- ANALYTICAL / DERIVED LAYER --------------------------------------

CREATE TABLE crop_recommendation (
    id              SERIAL PRIMARY KEY,
    farm_id         INTEGER NOT NULL REFERENCES farm(id) ON DELETE CASCADE,
    crop            VARCHAR(100) NOT NULL,
    confidence      NUMERIC(5,4) NOT NULL,      -- 0.0000–1.0000
    model_version   VARCHAR(50) NOT NULL,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_crop_rec_farm_created ON crop_recommendation(farm_id, created_at DESC);

CREATE TABLE market_recommendation (
    id                  SERIAL PRIMARY KEY,
    farm_id             INTEGER NOT NULL REFERENCES farm(id) ON DELETE CASCADE,
    crop                VARCHAR(100) NOT NULL,
    market_id           INTEGER NOT NULL REFERENCES market(id),
    distance_km         NUMERIC(7,2) NOT NULL,
    transport_cost_est  NUMERIC(10,2) NOT NULL,
    gross_price         NUMERIC(10,2) NOT NULL,
    net_price           NUMERIC(10,2) NOT NULL,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_market_rec_farm_created ON market_recommendation(farm_id, created_at DESC);

CREATE TABLE ai_insight (
    id              SERIAL PRIMARY KEY,
    farm_id         INTEGER NOT NULL REFERENCES farm(id) ON DELETE CASCADE,
    prompt_hash     VARCHAR(64) NOT NULL,       -- sha256 of the structured input, for cache lookup
    response_json   JSONB NOT NULL,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE(farm_id, prompt_hash)
);
```

**Design notes:**
- `farm.user_id UNIQUE` is what enforces the 1:1 constraint at the database level — not just application logic.
- `weather_snapshot` and `market_price` have composite `UNIQUE` constraints so re-running ingestion is idempotent (upsert-safe), which matters since you'll re-run these scripts during development.
- `ai_insight` caching by `prompt_hash` means identical inputs never trigger a duplicate paid LLM call — a genuine cost-awareness detail worth mentioning in an interview.
- All analytical tables carry `created_at`, so history accumulates naturally even with one farm — this is what feeds the analytics query in §5.

---

## 4. API Design

Base path: `/api/v1`. All endpoints except `/auth/*` require `Authorization: Bearer <token>`.

| Method | Path | Purpose | Notes |
|---|---|---|---|
| POST | `/auth/signup` | Create user | Returns access + refresh token |
| POST | `/auth/login` | Authenticate | Returns access + refresh token |
| POST | `/auth/refresh` | Rotate access token | Takes refresh token |
| GET | `/farm` | Get the current user's farm | 404 if not yet onboarded |
| POST | `/farm` | Create the farm (onboarding) | Triggers async ingestion (background task) |
| GET | `/farm/soil` | Latest soil snapshot | |
| GET | `/farm/weather?days=90` | Weather snapshots, range query | Powers trend chart |
| POST | `/farm/refresh` | Re-fetch soil + weather | Rate-limited (e.g., once/day) to avoid API abuse |
| GET | `/recommendations/crops` | Latest top-3 crop recommendations | Triggers ML inference if stale |
| GET | `/recommendations/markets?crop=wheat` | Market comparison for a crop | Computed on demand, cached briefly |
| GET | `/analytics/crop-performance` | The CTE/window-function endpoint | See §5 |
| GET | `/insight` | Latest cached AI explanation | |
| POST | `/insight/generate` | Force-regenerate AI explanation | Calls LLM, writes to `ai_insight` |

**Design choices worth defending in an interview:**
- `POST /farm` kicks off ingestion as a **FastAPI background task**, not inline — the endpoint returns immediately with a `202`-style "farm created, data syncing" response, and the frontend polls or re-fetches. This avoids a 10+ second blocking request on first load.
- `/farm/refresh` is deliberately rate-limited — shows awareness that free external APIs (SoilGrids, Open-Meteo) shouldn't be hammered on every page load.
- `/insight` (cached read) vs `/insight/generate` (forced write) are separate endpoints — this is what makes the LLM caching strategy visible and testable, rather than hidden inside a GET that silently sometimes calls an external API and sometimes doesn't.

### Example: response schema for `GET /recommendations/crops`

```json
{
  "farm_id": 1,
  "model_version": "rf-v1.2",
  "generated_at": "2026-07-28T09:12:00Z",
  "recommendations": [
    {"crop": "maize", "confidence": 0.81},
    {"crop": "millet", "confidence": 0.74},
    {"crop": "groundnut", "confidence": 0.63}
  ]
}
```

### Example: structured input/output contract for the LLM (`/insight/generate`)

**Input to LLM (constructed server-side, never raw DB rows):**
```json
{
  "farm_location": "Katpadi, Tamil Nadu",
  "top_crop": {"name": "maize", "confidence": 0.81},
  "soil_summary": {"ph": 6.4, "nitrogen": "medium", "organic_carbon": "low"},
  "weather_summary": {"avg_temp_c": 29.1, "rainfall_last_30d_mm": 112},
  "best_market": {"name": "Vellore Mandi", "net_price": 2140, "distance_km": 18}
}
```

**Required LLM output shape (enforced via function calling / JSON mode):**
```json
{
  "recommendation_summary": "string",
  "why_this_crop": "string",
  "this_weeks_actions": ["string", "string"],
  "market_advice": "string"
}
```
Enforcing this shape is what lets the frontend render it into fixed UI slots instead of dumping a paragraph of LLM prose — worth calling out as a deliberate integration choice.

---

## 5. The One Analytics Endpoint (SQL detail)

`GET /analytics/crop-performance` — ranks crops by historical recommendation confidence and realized market advantage, using a CTE + window function:

```sql
WITH crop_stats AS (
    SELECT
        cr.crop,
        AVG(cr.confidence) AS avg_confidence,
        COUNT(*) AS times_recommended
    FROM crop_recommendation cr
    WHERE cr.farm_id = :farm_id
    GROUP BY cr.crop
),
market_stats AS (
    SELECT
        mr.crop,
        AVG(mr.net_price) AS avg_net_price
    FROM market_recommendation mr
    WHERE mr.farm_id = :farm_id
    GROUP BY mr.crop
)
SELECT
    cs.crop,
    cs.avg_confidence,
    cs.times_recommended,
    ms.avg_net_price,
    RANK() OVER (ORDER BY cs.avg_confidence DESC, ms.avg_net_price DESC) AS overall_rank
FROM crop_stats cs
JOIN market_stats ms ON cs.crop = ms.crop
ORDER BY overall_rank;
```

This runs via SQLAlchemy Core (`text()`), not the ORM — keep that distinction visible in the code (`analytics_service.py` should be raw-SQL-only, separate from `ingestion_service.py`'s ORM writes).

---

## 6. What's deliberately excluded (put this in the README, not the code)

Multi-farm support, live logistics/Distance Matrix API, admin roles, real-time polling, RAG/embeddings, notifications. Each was scoped out to protect the 7–10 day timeline and ship a polished MVP rather than a half-built larger system.

---

## Next steps

Once you confirm this, the build order is: **(1)** SQLAlchemy models + Alembic migration → **(2)** seed script for markets → **(3)** ingestion service. Say the word and we'll start with the models.
