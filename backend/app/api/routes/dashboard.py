"""
Samiksha Backend - Dashboard API Routes
"""
from datetime import datetime, timedelta
from typing import Optional, List
from fastapi import APIRouter, Depends, Query
from pydantic import BaseModel
import random

from app.core.security import get_current_user

router = APIRouter()


# ============================================================
# Response Models
# ============================================================

class KPITile(BaseModel):
    """Single KPI tile for dashboard."""
    code: str
    title: str
    value: float | int | str
    unit: str = ""
    trend: str = "stable"  # up, down, stable
    trend_value: float = 0
    status: str = "normal"  # normal, warning, critical
    last_updated: datetime


class DashboardOverview(BaseModel):
    """Complete dashboard overview response."""
    district: str
    state: str
    as_of: datetime
    kpis: List[KPITile]
    alerts: List[dict]
    ai_pulse: Optional[str] = None


class BlockSummary(BaseModel):
    """Block-level KPI summary."""
    block_id: int
    block_name: str
    grievances_open: int
    grievances_resolved: int
    opd_today: int
    risk_level: str = "normal"


# ============================================================
# Mock Data Generators (POC - Will be replaced with real data)
# ============================================================

def generate_mock_kpis() -> List[KPITile]:
    """Generate mock KPI tiles for POC demo."""
    now = datetime.utcnow()
    
    return [
        KPITile(
            code="grievances_open",
            title="Open Grievances",
            value=random.randint(45, 78),
            unit="",
            trend="up" if random.random() > 0.5 else "down",
            trend_value=random.randint(-15, 20),
            status="warning" if random.random() > 0.7 else "normal",
            last_updated=now,
        ),
        KPITile(
            code="grievances_resolved_today",
            title="Resolved Today",
            value=random.randint(12, 28),
            unit="",
            trend="up",
            trend_value=random.randint(5, 15),
            status="normal",
            last_updated=now,
        ),
        KPITile(
            code="sla_breach",
            title="SLA Breached",
            value=random.randint(3, 12),
            unit="",
            trend="down",
            trend_value=random.randint(-5, -1),
            status="critical" if random.random() > 0.6 else "warning",
            last_updated=now,
        ),
        KPITile(
            code="opd_today",
            title="OPD Visits Today",
            value=random.randint(890, 1450),
            unit="patients",
            trend="stable",
            trend_value=random.randint(-5, 5),
            status="normal",
            last_updated=now,
        ),
        KPITile(
            code="bed_occupancy",
            title="Bed Occupancy",
            value=random.randint(62, 85),
            unit="%",
            trend="up" if random.random() > 0.5 else "stable",
            trend_value=random.randint(0, 8),
            status="warning" if random.random() > 0.7 else "normal",
            last_updated=now,
        ),
        KPITile(
            code="rainfall_today",
            title="Rainfall Today",
            value=round(random.uniform(0, 25), 1),
            unit="mm",
            trend="stable",
            trend_value=0,
            status="normal",
            last_updated=now,
        ),
        KPITile(
            code="temperature",
            title="Temperature",
            value=random.randint(8, 18),
            unit="°C",
            trend="stable",
            trend_value=0,
            status="normal",
            last_updated=now,
        ),
        KPITile(
            code="road_closures",
            title="Road Closures",
            value=random.randint(0, 3),
            unit="routes",
            trend="down",
            trend_value=random.randint(-2, 0),
            status="critical" if random.random() > 0.8 else "normal",
            last_updated=now,
        ),
    ]


def generate_mock_alerts() -> List[dict]:
    """Generate mock alerts for POC demo."""
    alerts = [
        {
            "id": 1,
            "type": "warning",
            "title": "High Grievance Inflow",
            "message": "Naina Devi block showing 32% higher complaints than weekly average",
            "department": "General Administration",
            "timestamp": datetime.utcnow() - timedelta(hours=2),
        },
        {
            "id": 2,
            "type": "info",
            "title": "Weather Advisory",
            "message": "IMD Yellow Alert: Light to moderate rainfall expected in next 24 hours",
            "department": "Disaster Management",
            "timestamp": datetime.utcnow() - timedelta(hours=4),
        },
    ]
    return alerts


def generate_ai_pulse() -> str:
    """Generate mock AI pulse summary for POC demo."""
    summaries = [
        "📊 **Today's Pulse**: Grievance resolution rate improved by 15% vs last week. Naina Devi block needs attention - 8 complaints pending >7 days. OPD load normal across all facilities. No weather-related disruptions expected.",
        "📊 **Today's Pulse**: 5 SLA breaches detected in water supply complaints (Ghumarwin block). Health metrics stable. Light rainfall (12mm) recorded overnight - no impact on roads. CM Window complaints down 8% this week.",
        "📊 **Today's Pulse**: District grievance backlog at 67 (down from 82 last week). CHC Bilaspur OPD surge (+28%) - monitoring for outbreak signals. All 4 national highways operational. Weekly review targets on track.",
    ]
    return random.choice(summaries)


# ============================================================
# API Endpoints
# ============================================================

@router.get("/overview", response_model=DashboardOverview)
async def get_dashboard_overview(
    current_user: dict = Depends(get_current_user),
):
    """
    Get complete dashboard overview for DC Operations view.
    
    Returns:
    - District info
    - All KPI tiles
    - Active alerts
    - AI-generated daily pulse summary
    """
    return DashboardOverview(
        district="Bilaspur",
        state="Himachal Pradesh",
        as_of=datetime.utcnow(),
        kpis=generate_mock_kpis(),
        alerts=generate_mock_alerts(),
        ai_pulse=generate_ai_pulse(),
    )


@router.get("/blocks")
async def get_block_summaries(
    current_user: dict = Depends(get_current_user),
) -> List[BlockSummary]:
    """
    Get KPI summaries for all blocks (for map view).
    """
    blocks = [
        "Bilaspur Sadar", "Ghumarwin", "Naina Devi Ji", 
        "Jhandutta", "Talai", "Swarghat"
    ]
    
    summaries = []
    for i, block in enumerate(blocks, start=1):
        risk = "normal"
        if random.random() > 0.75:
            risk = "warning"
        if random.random() > 0.9:
            risk = "critical"
            
        summaries.append(BlockSummary(
            block_id=i,
            block_name=block,
            grievances_open=random.randint(5, 25),
            grievances_resolved=random.randint(10, 40),
            opd_today=random.randint(80, 280),
            risk_level=risk,
        ))
    
    return summaries


@router.get("/trends/{kpi_code}")
async def get_kpi_trend(
    kpi_code: str,
    days: int = Query(default=7, le=90),
    current_user: dict = Depends(get_current_user),
):
    """
    Get historical trend data for a specific KPI.
    
    Args:
        kpi_code: KPI identifier (e.g., 'grievances_open', 'opd_today')
        days: Number of days of history (default: 7, max: 90)
    """
    trend_data = []
    base_value = random.randint(50, 200)
    
    for i in range(days, 0, -1):
        date = datetime.utcnow() - timedelta(days=i)
        value = base_value + random.randint(-20, 30)
        trend_data.append({
            "date": date.strftime("%Y-%m-%d"),
            "value": max(0, value),
        })
    
    return {
        "kpi_code": kpi_code,
        "days": days,
        "data": trend_data,
    }


@router.get("/scorecard")
async def get_district_scorecard(
    current_user: dict = Depends(get_current_user),
):
    """
    Get district scorecard for CM-level reporting.
    """
    return {
        "district": "Bilaspur",
        "period": "January 2026",
        "overall_score": random.randint(72, 88),
        "categories": [
            {"name": "Governance", "score": random.randint(70, 95), "trend": "up"},
            {"name": "Health", "score": random.randint(65, 90), "trend": "stable"},
            {"name": "Infrastructure", "score": random.randint(60, 85), "trend": "up"},
            {"name": "Disaster Readiness", "score": random.randint(75, 95), "trend": "stable"},
        ],
        "highlights": [
            "Grievance resolution improved by 18% MoM",
            "All PHCs staffed at 100% for first time in 6 months",
            "Zero road fatalities on NH-21 in December",
        ],
        "concerns": [
            "Water supply complaints up 12% in Ghumarwin",
            "2 schools without functional mid-day meal kitchen",
        ],
        "generated_at": datetime.utcnow(),
    }
