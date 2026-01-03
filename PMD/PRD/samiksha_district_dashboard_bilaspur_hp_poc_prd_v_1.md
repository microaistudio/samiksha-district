# Samiksha — District Dashboard (Bilaspur, HP)
## POC Product Requirements Document (PRD) v1.0

---

## 1. Purpose of the POC
The purpose of this POC is to **demonstrate a fully functioning Samiksha District Dashboard** using **publicly available online resources and light manual feeds**, without waiting for deep government system integrations.

The POC must:
- Visually and functionally impress the **District Collector (DC)**
- Be credible enough for **CM-level presentation**
- Prove value quickly → unlock Phase‑1 budget

---

## 2. POC success criteria (non‑negotiable)
The POC will be considered successful if:
1. DC can see **district health at a glance** on one screen
2. Data refreshes automatically (daily or hourly)
3. Dashboard shows **real Bilaspur data**, not dummy charts
4. CM‑ready **PDF/PPT brief** can be generated
5. System clearly shows how it scales with official integrations

---

## 3. Target users
| Role | What they need |
|----|----|
| District Collector | Daily operational visibility, alerts, exceptions |
| ADM / SDM | Block-wise drilldown, follow-up items |
| Department Nodal Officers | Department KPIs & pending issues |
| CM Office (Viewer) | High-level scorecard & trends |

---

## 4. POC scope (what we WILL build)

### 4.1 Core dashboard modules

#### A. District Overview (Landing Page)
- Population & administrative snapshot (static)
- Blocks / Tehsils count
- Key live indicators (tiles):
  - Grievances
  - Health load
  - Weather / rainfall
  - Roads / incidents

#### B. Grievance Monitoring (POC level)
- Open vs resolved trend
- Daily inflow vs closure
- Block-wise grievance heatmap
- SLA breach indicator

*Source:* publicly available grievance statistics / sample daily reports

#### C. Health Snapshot
- OPD trend (daily)
- Facility count (PHC/CHC/District Hospital)
- Alert flag if abnormal surge detected

*Source:* public health dashboards, daily bulletins (where available)

#### D. Weather & Risk Monitor
- Rainfall (today vs normal)
- Extreme weather alert banner
- Simple landslide / flood risk flag

*Source:* IMD public APIs / weather feeds

#### E. District Map View
- Block-wise heatmap
- Click → view key indicators per block

---

## 5. AI-assisted features (POC‑safe)
> AI supports officers; it does **not** take decisions.

### Included in POC
- **Daily District Pulse (auto-summary)**
  - “Top 5 things the DC should know today”
- **Weekly CM Brief (auto-generated text)**
- **Anomaly flags** (simple statistical thresholds)

### Explicitly excluded in POC
- No predictive policing
- No automated decisions
- No personal data processing

---

## 6. Data sources (POC‑friendly)
| Category | Source type |
|------|------|
| Demographics | Census / District portal (static) |
| Grievances | Public stats / CSV uploads |
| Health | Public dashboards / reports |
| Weather | IMD / Open weather APIs |
| Geography | Open GIS shape files |

> All sources are **public or consent-free**.

---

## 7. Functional requirements

### Dashboard
- Responsive web UI
- Role-based views (DC / Viewer)
- Auto-refresh (configurable)

### Data
- Daily ingestion jobs
- Manual CSV upload option
- Data freshness indicator

### Export
- One-click **PDF** dashboard snapshot
- One-click **PPT** CM brief

---

## 8. Non-functional requirements
- Load time < 3 seconds
- Runs on modest VM (POC infra)
- Secure login (basic auth / demo SSO)
- Audit log for uploads

---

## 9. POC timeline (realistic)
| Week | Deliverable |
|----|----|
| Week 1 | Data ingestion + base dashboard |
| Week 2 | Map view + grievance & health modules |
| Week 3 | AI summaries + exports |
| Week 4 | Polishing + DC demo |

---

## 10. POC deliverables
1. Live Samiksha Dashboard (web)
2. CM-ready PDF & PPT export
3. Architecture & scaling note
4. Phase‑1 integration roadmap

---

## 11. Phase‑1 handover message (important)
> This POC uses public data and lightweight feeds. With official system access, Samiksha can become the **authoritative district intelligence platform**.

