# VectraCore™ – The Responsible Automotive Intelligence Network

**Core Mission:** Transform Hero MotorCorp's after-sales from reactive (breakdown → repair) to predictive (detect → prevent → learn).

## 🏗️ System Architecture

VectraCore is built across 5 intelligent layers, each contained in its own module within this repository.

| Module | Directory | Description | Stack |
|:---|:---|:---|:---|
| **Backend** | `vectracore_backend` | Core API & Data Ingestion | FastAPI, PostgreSQL, Redis, Kafka |
| **Agents** | `vectracore_agents` | Predictive Orchestration | LangGraph, XGBoost, LangChain |
| **Voice** | `vectracore_voice` | Customer Engagement | Twilio, Google TTS/STT, GPT-4 |
| **Insights** | `vectracore_manufacturing` | Manufacturing Intelligence | BERTopic, Neo4j, Pandas |
| **Frontend** | `vectracore_frontend` | Web Dashboard | React 18, TailwindCSS, Plotly |
| **Tests** | `vectracore_tests` | QA & CI/CD | Pytest, Locust, Docker |

---

## 🚀 Quick Start

### Prerequisites
- Python 3.11+
- Node.js 18+
- Docker & Docker Compose
- *Optional:* PostgreSQL, Redis, Neo4j (for full local environment)

### 1. Setup Backend
```bash
cd vectracore_backend
pip install -r requirements.txt
cp .env.example .env
uvicorn main:app --reload
```

### 2. Run Agents
```bash
cd vectracore_agents
pip install -r agent_requirements.txt
python agent_main.py
```

### 3. Start Dashboard
```bash
cd vectracore_frontend
npm install
npm run dev
```

### 4. Run Tests
```bash
pip install -r vectracore_tests/requirements-test.txt
pytest vectracore_tests/
```

## 📜 Documentation

For a detailed deep-dive into running each component, please refer to the specific `README.md` within each subdirectory or the implementation plan.

