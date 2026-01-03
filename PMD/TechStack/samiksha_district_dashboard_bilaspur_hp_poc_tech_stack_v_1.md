# Samiksha — District Dashboard (Bilaspur, HP)
## POC Technology Stack & Architecture v1.0

---

## 1. Design principles
- **Government-first**: simple, explainable, auditable
- **POC-fast**: minimum infra, maximum impact
- **Replaceable**: every component can later connect to official systems

---

## 2. High-level architecture

**Sources → Ingestion → Central Store → KPI/AI Layer → Dashboard & Exports**

---

## 3. Frontend
- **Framework:** React (with Vite or Next.js)
- **UI Library:** MUI / Ant Design (govt-safe look)
- **Charts:** ECharts / Recharts
- **Maps:** Mapbox / Leaflet

**Key screens:**
- DC Overview
- Block Map View
- CM Brief Preview

---

## 4. Backend / API
- **Framework:** FastAPI (Python)
- **Auth:** Role-based login (JWT / basic auth for POC)
- **API types:**
  - KPI APIs
  - Data ingestion APIs
  - Export APIs

---

## 5. Data layer
- **Database:** PostgreSQL
- **Time-series tables:** Daily metrics
- **Object storage:** Local FS / MinIO (for PDFs, raw files)

---

## 6. Data ingestion
- Scheduled ETL jobs (cron / Celery)
- CSV / Excel upload
- REST pulls from public APIs

---

## 7. AI & analytics layer (POC‑safe)
- **Summarization:** OpenAI / Gemini API (configurable)
- **Anomaly detection:** Simple statistical thresholds (z-score / % deviation)
- **Narrative generation:** Prompt templates (auditable)

> AI outputs are always tagged as **Advisory**.

---

## 8. Export & reporting
- **PDF:** WeasyPrint / ReportLab
- **PPT:** python-pptx
- **Templates:** CM Brief, Weekly Review

---

## 9. Deployment (POC)

### Option A: Cloud VM
- 4 vCPU
- 8–16 GB RAM
- 100 GB SSD

### Option B: State DC (later)
- Same stack, hardened

---

## 10. Security (POC level)
- HTTPS
- Role-based access
- Audit logs
- No personal data storage

---

## 11. Monitoring & ops
- App logs
- Basic health endpoints
- Manual backup

---

## 12. What easily upgrades in Phase‑1
- Official grievance system APIs
- Health MIS integrations
- SSO (HPSSO / Parichay)
- GIS risk layers
- Advanced AI models (on‑prem if needed)

---

## 13. Why this stack works for DC & CM
- Proven open-source stack
- Explainable AI usage
- Low infra cost
- Easy approval path

---

## 14. One-line tech summary
**Samiksha POC uses a lightweight FastAPI + React stack with AI-assisted analytics to deliver a real-time district dashboard that is secure, auditable, and scalable.**

