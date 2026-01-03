"""
Samiksha Backend - Health Metrics API Routes
"""
from datetime import datetime, timedelta
from typing import List
from fastapi import APIRouter, Depends, Query
from pydantic import BaseModel
import random

from app.core.security import get_current_user

router = APIRouter()


class FacilitySummary(BaseModel):
    """Health facility summary."""
    facility_id: int
    name: str
    facility_type: str
    block: str
    opd_today: int
    ipd_count: int
    bed_occupancy: float
    alert_flag: bool
    alert_reason: str = ""


class HealthStats(BaseModel):
    """District health statistics."""
    total_facilities: int
    phc_count: int
    chc_count: int
    district_hospitals: int
    opd_today: int
    opd_7day_avg: int
    surge_alert: bool
    surge_blocks: List[str]


@router.get("/stats", response_model=HealthStats)
async def get_health_stats(
    current_user: dict = Depends(get_current_user),
):
    """Get overall health statistics for the district."""
    opd_today = random.randint(900, 1500)
    opd_avg = random.randint(850, 1100)
    surge_alert = opd_today > opd_avg * 1.25
    
    return HealthStats(
        total_facilities=random.randint(42, 48),
        phc_count=random.randint(28, 32),
        chc_count=random.randint(6, 8),
        district_hospitals=1,
        opd_today=opd_today,
        opd_7day_avg=opd_avg,
        surge_alert=surge_alert,
        surge_blocks=["Naina Devi Ji"] if surge_alert else [],
    )


@router.get("/facilities")
async def get_facilities(
    current_user: dict = Depends(get_current_user),
) -> List[FacilitySummary]:
    """Get list of all health facilities with today's metrics."""
    facilities = [
        ("District Hospital Bilaspur", "district_hospital", "Bilaspur Sadar"),
        ("CHC Ghumarwin", "chc", "Ghumarwin"),
        ("CHC Naina Devi", "chc", "Naina Devi Ji"),
        ("PHC Talai", "phc", "Talai"),
        ("PHC Jhandutta", "phc", "Jhandutta"),
        ("PHC Swarghat", "phc", "Swarghat"),
    ]
    
    result = []
    for i, (name, ftype, block) in enumerate(facilities, 1):
        opd = random.randint(40, 350) if ftype != "district_hospital" else random.randint(250, 450)
        occupancy = round(random.uniform(45, 92), 1)
        alert = occupancy > 85 or opd > 300
        
        result.append(FacilitySummary(
            facility_id=i,
            name=name,
            facility_type=ftype,
            block=block,
            opd_today=opd,
            ipd_count=random.randint(5, 45),
            bed_occupancy=occupancy,
            alert_flag=alert,
            alert_reason="High bed occupancy" if occupancy > 85 else ("OPD surge" if opd > 300 else ""),
        ))
    
    return result


@router.get("/opd-trend")
async def get_opd_trend(
    days: int = Query(default=7, le=30),
    current_user: dict = Depends(get_current_user),
):
    """Get daily OPD trend for the district."""
    trend = []
    for i in range(days, 0, -1):
        date = datetime.utcnow() - timedelta(days=i)
        trend.append({
            "date": date.strftime("%Y-%m-%d"),
            "opd_count": random.randint(800, 1400),
            "emergency": random.randint(15, 45),
        })
    return {"days": days, "data": trend}


@router.get("/alerts")
async def get_health_alerts(
    current_user: dict = Depends(get_current_user),
):
    """Get active health alerts."""
    alerts = []
    
    if random.random() > 0.6:
        alerts.append({
            "id": 1,
            "type": "warning",
            "title": "OPD Surge Detected",
            "message": f"CHC Naina Devi showing {random.randint(25, 40)}% higher OPD than weekly average",
            "facility": "CHC Naina Devi",
            "timestamp": datetime.utcnow() - timedelta(hours=random.randint(1, 6)),
        })
    
    if random.random() > 0.7:
        alerts.append({
            "id": 2,
            "type": "info",
            "title": "High Bed Occupancy",
            "message": "District Hospital at 88% bed occupancy",
            "facility": "District Hospital Bilaspur",
            "timestamp": datetime.utcnow() - timedelta(hours=random.randint(2, 8)),
        })
    
    return {"total": len(alerts), "alerts": alerts}
