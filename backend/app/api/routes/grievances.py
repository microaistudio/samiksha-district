"""
Samiksha Backend - Grievances API Routes
"""
from datetime import datetime, timedelta
from typing import Optional, List
from fastapi import APIRouter, Depends, Query
from pydantic import BaseModel
import random

from app.core.security import get_current_user

router = APIRouter()


class GrievanceStats(BaseModel):
    """Grievance statistics summary."""
    total_open: int
    total_resolved: int
    resolved_today: int
    sla_breached: int
    avg_resolution_days: float
    inflow_today: int


class GrievanceByDepartment(BaseModel):
    """Grievances grouped by department."""
    department: str
    open: int
    resolved: int
    breached: int


class GrievanceByBlock(BaseModel):
    """Grievances grouped by block."""
    block_id: int
    block_name: str
    open: int
    resolved: int
    breached: int
    intensity: str  # low, medium, high


@router.get("/stats", response_model=GrievanceStats)
async def get_grievance_stats(
    current_user: dict = Depends(get_current_user),
):
    """Get overall grievance statistics for the district."""
    return GrievanceStats(
        total_open=random.randint(55, 85),
        total_resolved=random.randint(180, 250),
        resolved_today=random.randint(8, 22),
        sla_breached=random.randint(4, 12),
        avg_resolution_days=round(random.uniform(3.5, 6.5), 1),
        inflow_today=random.randint(10, 25),
    )


@router.get("/by-department")
async def get_grievances_by_department(
    current_user: dict = Depends(get_current_user),
) -> List[GrievanceByDepartment]:
    """Get grievance breakdown by department."""
    departments = [
        "Revenue", "Jal Shakti", "PWD", "Health", 
        "Education", "Electricity", "Police", "Other"
    ]
    
    return [
        GrievanceByDepartment(
            department=dept,
            open=random.randint(3, 18),
            resolved=random.randint(15, 45),
            breached=random.randint(0, 4),
        )
        for dept in departments
    ]


@router.get("/by-block")
async def get_grievances_by_block(
    current_user: dict = Depends(get_current_user),
) -> List[GrievanceByBlock]:
    """Get grievance breakdown by block (for heatmap)."""
    blocks = [
        (1, "Bilaspur Sadar"),
        (2, "Ghumarwin"),
        (3, "Naina Devi Ji"),
        (4, "Jhandutta"),
        (5, "Talai"),
        (6, "Swarghat"),
    ]
    
    result = []
    for block_id, block_name in blocks:
        open_count = random.randint(5, 25)
        intensity = "low"
        if open_count > 15:
            intensity = "medium"
        if open_count > 20:
            intensity = "high"
            
        result.append(GrievanceByBlock(
            block_id=block_id,
            block_name=block_name,
            open=open_count,
            resolved=random.randint(20, 50),
            breached=random.randint(0, 5),
            intensity=intensity,
        ))
    
    return result


@router.get("/trend")
async def get_grievance_trend(
    days: int = Query(default=7, le=30),
    current_user: dict = Depends(get_current_user),
):
    """Get daily inflow vs resolution trend."""
    trend = []
    for i in range(days, 0, -1):
        date = datetime.utcnow() - timedelta(days=i)
        trend.append({
            "date": date.strftime("%Y-%m-%d"),
            "inflow": random.randint(8, 28),
            "resolved": random.randint(10, 30),
        })
    return {"days": days, "data": trend}


@router.get("/sla-breaches")
async def get_sla_breaches(
    current_user: dict = Depends(get_current_user),
):
    """Get list of SLA-breached grievances requiring attention."""
    breaches = []
    for i in range(random.randint(3, 8)):
        days_overdue = random.randint(1, 15)
        breaches.append({
            "id": f"GRV2026{random.randint(1000, 9999)}",
            "subject": random.choice([
                "Water supply issue in ward 5",
                "Road repair pending since October",
                "Electricity pole damaged",
                "Pension not received",
                "Ration card correction",
            ]),
            "department": random.choice(["Jal Shakti", "PWD", "Electricity", "Revenue"]),
            "block": random.choice(["Bilaspur Sadar", "Ghumarwin", "Naina Devi Ji"]),
            "days_overdue": days_overdue,
            "priority": "critical" if days_overdue > 10 else "high",
        })
    
    return {"total": len(breaches), "items": breaches}
