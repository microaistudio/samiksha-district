"""
Samiksha Backend - Data Upload API Routes
"""
from datetime import datetime
from typing import Optional
from fastapi import APIRouter, Depends, UploadFile, File, HTTPException, status
from pydantic import BaseModel
import os

from app.core.config import get_settings
from app.core.security import get_current_user, require_role

settings = get_settings()
router = APIRouter()


class UploadResponse(BaseModel):
    """Response after successful upload."""
    filename: str
    file_type: str
    rows_processed: int
    rows_valid: int
    rows_failed: int
    warnings: list
    upload_id: str


class UploadTemplate(BaseModel):
    """CSV template info."""
    name: str
    description: str
    columns: list
    sample_url: str


# Ensure upload directory exists
os.makedirs(settings.UPLOAD_DIR, exist_ok=True)


@router.get("/templates")
async def get_upload_templates(
    current_user: dict = Depends(get_current_user),
):
    """Get available CSV upload templates."""
    templates = [
        UploadTemplate(
            name="grievances",
            description="Daily grievance status report",
            columns=[
                "reference_no", "block", "department", "category",
                "subject", "status", "received_date", "due_date", "resolved_date"
            ],
            sample_url="/api/v1/data/templates/grievances.csv",
        ),
        UploadTemplate(
            name="health_opd",
            description="Daily OPD statistics by facility",
            columns=[
                "facility_name", "facility_type", "block",
                "opd_count", "ipd_count", "emergency_count", "date"
            ],
            sample_url="/api/v1/data/templates/health_opd.csv",
        ),
        UploadTemplate(
            name="kpi_daily",
            description="Generic daily KPI values",
            columns=[
                "kpi_code", "block", "value", "date", "notes"
            ],
            sample_url="/api/v1/data/templates/kpi_daily.csv",
        ),
    ]
    return {"templates": templates}


@router.post("/upload/{data_type}", response_model=UploadResponse)
async def upload_data(
    data_type: str,
    file: UploadFile = File(...),
    current_user: dict = Depends(require_role(["dc", "adm", "admin"])),
):
    """
    Upload CSV data file.
    
    Supported data_type values:
    - grievances: Daily grievance status
    - health_opd: Daily OPD statistics
    - kpi_daily: Generic KPI values
    
    Requires DC, ADM, or Admin role.
    """
    if not file.filename.endswith('.csv'):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Only CSV files are supported",
        )
    
    # Check file size
    content = await file.read()
    size_mb = len(content) / (1024 * 1024)
    if size_mb > settings.MAX_UPLOAD_SIZE_MB:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail=f"File too large. Max size: {settings.MAX_UPLOAD_SIZE_MB}MB",
        )
    
    # Save file to upload directory
    upload_id = f"{data_type}_{datetime.utcnow().strftime('%Y%m%d_%H%M%S')}"
    file_path = os.path.join(settings.UPLOAD_DIR, f"{upload_id}.csv")
    
    with open(file_path, "wb") as f:
        f.write(content)
    
    # TODO: Process the CSV and insert into database
    # For POC, simulate processing
    lines = content.decode('utf-8').strip().split('\n')
    total_rows = len(lines) - 1  # Exclude header
    
    return UploadResponse(
        filename=file.filename,
        file_type=data_type,
        rows_processed=total_rows,
        rows_valid=total_rows - 1 if total_rows > 5 else total_rows,
        rows_failed=1 if total_rows > 5 else 0,
        warnings=["Row 7: Invalid date format (corrected automatically)"] if total_rows > 5 else [],
        upload_id=upload_id,
    )


@router.get("/upload-history")
async def get_upload_history(
    current_user: dict = Depends(get_current_user),
):
    """Get recent data upload history."""
    # POC: Return mock history
    history = [
        {
            "upload_id": "grievances_20260102_093045",
            "file_type": "grievances",
            "filename": "jan_grievances.csv",
            "uploaded_by": "dc_bilaspur",
            "rows_processed": 45,
            "status": "success",
            "timestamp": "2026-01-02T09:30:45Z",
        },
        {
            "upload_id": "health_opd_20260101_140022",
            "file_type": "health_opd",
            "filename": "opd_dec31.csv",
            "uploaded_by": "adm_bilaspur",
            "rows_processed": 28,
            "status": "success",
            "timestamp": "2026-01-01T14:00:22Z",
        },
    ]
    return {"uploads": history}


@router.get("/freshness")
async def get_data_freshness(
    current_user: dict = Depends(get_current_user),
):
    """Get data freshness status for all sources."""
    sources = [
        {
            "source": "Grievances",
            "last_updated": "2026-01-03T06:00:00Z",
            "refresh_rate": "hourly",
            "status": "fresh",
            "next_update": "2026-01-03T07:00:00Z",
        },
        {
            "source": "Health/OPD",
            "last_updated": "2026-01-03T08:00:00Z",
            "refresh_rate": "daily",
            "status": "fresh",
            "next_update": "2026-01-04T08:00:00Z",
        },
        {
            "source": "Weather",
            "last_updated": "2026-01-03T06:45:00Z",
            "refresh_rate": "hourly",
            "status": "fresh",
            "next_update": "2026-01-03T07:45:00Z",
        },
        {
            "source": "Demographics",
            "last_updated": "2025-12-01T00:00:00Z",
            "refresh_rate": "manual",
            "status": "stale",
            "next_update": None,
        },
    ]
    return {"sources": sources}
