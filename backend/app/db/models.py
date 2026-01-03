"""
Samiksha Backend - Database Models
"""
from datetime import datetime
from sqlalchemy import (
    Column, Integer, String, Float, DateTime, Text, 
    ForeignKey, Boolean, Enum as SQLEnum, Index
)
from sqlalchemy.orm import relationship, declarative_base
import enum

Base = declarative_base()


class UserRole(str, enum.Enum):
    """User role enumeration."""
    ADMIN = "admin"
    DC = "dc"
    ADM = "adm"
    NODAL = "nodal"
    VIEWER = "viewer"


class User(Base):
    """User model for authentication."""
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), unique=True, index=True, nullable=False)
    email = Column(String(100), unique=True, index=True)
    hashed_password = Column(String(255), nullable=False)
    full_name = Column(String(100))
    role = Column(SQLEnum(UserRole), default=UserRole.VIEWER)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


class District(Base):
    """District master table."""
    __tablename__ = "districts"
    
    id = Column(Integer, primary_key=True, index=True)
    code = Column(String(10), unique=True, nullable=False)
    name = Column(String(100), nullable=False)
    state = Column(String(50), default="Himachal Pradesh")
    population = Column(Integer)
    area_sq_km = Column(Float)
    blocks_count = Column(Integer)
    tehsils_count = Column(Integer)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    blocks = relationship("Block", back_populates="district")


class Block(Base):
    """Block/Tehsil master table."""
    __tablename__ = "blocks"
    
    id = Column(Integer, primary_key=True, index=True)
    code = Column(String(10), unique=True, nullable=False)
    name = Column(String(100), nullable=False)
    district_id = Column(Integer, ForeignKey("districts.id"), nullable=False)
    block_type = Column(String(20), default="block")  # block, tehsil
    population = Column(Integer)
    geojson = Column(Text)  # For map rendering
    
    # Relationships
    district = relationship("District", back_populates="blocks")
    grievances = relationship("Grievance", back_populates="block")
    health_metrics = relationship("HealthMetric", back_populates="block")


class KPIValue(Base):
    """Time-series KPI values for dashboard tiles."""
    __tablename__ = "kpi_values"
    
    id = Column(Integer, primary_key=True, index=True)
    kpi_code = Column(String(50), nullable=False, index=True)
    district_id = Column(Integer, ForeignKey("districts.id"), nullable=False)
    block_id = Column(Integer, ForeignKey("blocks.id"), nullable=True)
    value = Column(Float, nullable=False)
    value_text = Column(String(100))  # For non-numeric values
    recorded_at = Column(DateTime, nullable=False, index=True)
    source = Column(String(50))  # csv_upload, api, manual
    created_at = Column(DateTime, default=datetime.utcnow)
    
    __table_args__ = (
        Index('ix_kpi_lookup', 'kpi_code', 'district_id', 'recorded_at'),
    )


class GrievanceStatus(str, enum.Enum):
    """Grievance status enumeration."""
    OPEN = "open"
    IN_PROGRESS = "in_progress"
    RESOLVED = "resolved"
    CLOSED = "closed"


class Grievance(Base):
    """Grievance tracking table."""
    __tablename__ = "grievances"
    
    id = Column(Integer, primary_key=True, index=True)
    reference_no = Column(String(50), unique=True, index=True)
    block_id = Column(Integer, ForeignKey("blocks.id"), nullable=True)
    department = Column(String(100))
    category = Column(String(100))
    subject = Column(Text)
    status = Column(SQLEnum(GrievanceStatus), default=GrievanceStatus.OPEN)
    priority = Column(String(20), default="normal")
    received_date = Column(DateTime, nullable=False)
    due_date = Column(DateTime)
    resolved_date = Column(DateTime)
    sla_breached = Column(Boolean, default=False)
    source = Column(String(50))  # cm_window, jan_samvad, manual
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    block = relationship("Block", back_populates="grievances")
    
    __table_args__ = (
        Index('ix_grievance_status_date', 'status', 'received_date'),
    )


class HealthMetric(Base):
    """Health facility and OPD metrics."""
    __tablename__ = "health_metrics"
    
    id = Column(Integer, primary_key=True, index=True)
    block_id = Column(Integer, ForeignKey("blocks.id"), nullable=True)
    facility_name = Column(String(100))
    facility_type = Column(String(20))  # phc, chc, district_hospital
    opd_count = Column(Integer, default=0)
    ipd_count = Column(Integer, default=0)
    emergency_count = Column(Integer, default=0)
    bed_occupancy = Column(Float)  # percentage
    recorded_date = Column(DateTime, nullable=False, index=True)
    alert_flag = Column(Boolean, default=False)
    alert_reason = Column(String(200))
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    block = relationship("Block", back_populates="health_metrics")


class WeatherData(Base):
    """Weather and rainfall data."""
    __tablename__ = "weather_data"
    
    id = Column(Integer, primary_key=True, index=True)
    district_id = Column(Integer, ForeignKey("districts.id"), nullable=False)
    block_id = Column(Integer, ForeignKey("blocks.id"), nullable=True)
    recorded_at = Column(DateTime, nullable=False, index=True)
    temperature_c = Column(Float)
    humidity_pct = Column(Float)
    rainfall_mm = Column(Float, default=0)
    rainfall_normal_mm = Column(Float)  # seasonal normal
    wind_speed_kmh = Column(Float)
    weather_alert = Column(String(20))  # yellow, orange, red
    alert_description = Column(String(200))
    created_at = Column(DateTime, default=datetime.utcnow)


class AuditLog(Base):
    """Audit trail for all data changes."""
    __tablename__ = "audit_logs"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    action = Column(String(50), nullable=False)  # upload, update, delete
    entity_type = Column(String(50))  # grievance, health_metric, etc.
    entity_id = Column(Integer)
    details = Column(Text)  # JSON of what changed
    ip_address = Column(String(45))
    created_at = Column(DateTime, default=datetime.utcnow, index=True)
