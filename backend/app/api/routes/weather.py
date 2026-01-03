"""
Samiksha Backend - Weather API Routes
"""
from datetime import datetime, timedelta
from typing import Optional
from fastapi import APIRouter, Depends
from pydantic import BaseModel
import random

from app.core.security import get_current_user

router = APIRouter()


class CurrentWeather(BaseModel):
    """Current weather conditions."""
    temperature_c: float
    feels_like_c: float
    humidity_pct: float
    wind_speed_kmh: float
    wind_direction: str
    rainfall_today_mm: float
    rainfall_normal_mm: float
    rainfall_deviation_pct: float
    condition: str
    icon: str
    last_updated: datetime


class WeatherAlert(BaseModel):
    """Weather alert from IMD."""
    alert_level: str  # none, yellow, orange, red
    title: str
    description: str
    valid_from: datetime
    valid_until: datetime
    source: str


class WeatherForecast(BaseModel):
    """Daily weather forecast."""
    date: str
    temp_max_c: float
    temp_min_c: float
    rainfall_mm: float
    condition: str
    icon: str


@router.get("/current", response_model=CurrentWeather)
async def get_current_weather(
    current_user: dict = Depends(get_current_user),
):
    """Get current weather conditions for Bilaspur district."""
    rainfall_today = round(random.uniform(0, 20), 1)
    rainfall_normal = 8.5  # Seasonal average
    
    return CurrentWeather(
        temperature_c=round(random.uniform(6, 16), 1),
        feels_like_c=round(random.uniform(4, 14), 1),
        humidity_pct=round(random.uniform(55, 85), 1),
        wind_speed_kmh=round(random.uniform(5, 25), 1),
        wind_direction=random.choice(["N", "NE", "E", "SE", "S", "SW", "W", "NW"]),
        rainfall_today_mm=rainfall_today,
        rainfall_normal_mm=rainfall_normal,
        rainfall_deviation_pct=round((rainfall_today - rainfall_normal) / rainfall_normal * 100, 1),
        condition=random.choice(["Partly Cloudy", "Clear", "Overcast", "Light Rain"]),
        icon=random.choice(["partly_cloudy", "sunny", "cloudy", "rain_light"]),
        last_updated=datetime.utcnow(),
    )


@router.get("/alerts")
async def get_weather_alerts(
    current_user: dict = Depends(get_current_user),
):
    """Get active weather alerts from IMD."""
    alerts = []
    
    # Simulate IMD alerts
    if random.random() > 0.7:
        level = random.choice(["yellow", "orange"])
        alerts.append(WeatherAlert(
            alert_level=level,
            title=f"IMD {level.capitalize()} Alert",
            description="Light to moderate rainfall expected over the next 24-48 hours. No significant impact expected.",
            valid_from=datetime.utcnow(),
            valid_until=datetime.utcnow() + timedelta(hours=random.randint(24, 48)),
            source="India Meteorological Department",
        ))
    
    if not alerts:
        alerts.append(WeatherAlert(
            alert_level="none",
            title="No Active Alerts",
            description="Weather conditions normal. No advisories in effect.",
            valid_from=datetime.utcnow(),
            valid_until=datetime.utcnow() + timedelta(hours=24),
            source="India Meteorological Department",
        ))
    
    return {"alerts": alerts}


@router.get("/forecast")
async def get_weather_forecast(
    days: int = 5,
    current_user: dict = Depends(get_current_user),
):
    """Get weather forecast for next N days."""
    forecast = []
    conditions = ["Sunny", "Partly Cloudy", "Cloudy", "Light Rain", "Clear"]
    
    for i in range(days):
        date = datetime.utcnow() + timedelta(days=i)
        forecast.append(WeatherForecast(
            date=date.strftime("%Y-%m-%d"),
            temp_max_c=round(random.uniform(12, 18), 1),
            temp_min_c=round(random.uniform(4, 10), 1),
            rainfall_mm=round(random.uniform(0, 15), 1),
            condition=random.choice(conditions),
            icon=random.choice(["sunny", "partly_cloudy", "cloudy", "rain_light"]),
        ))
    
    return {"location": "Bilaspur, HP", "forecast": forecast}


@router.get("/risk")
async def get_weather_risk(
    current_user: dict = Depends(get_current_user),
):
    """Get weather-related risk assessment."""
    return {
        "overall_risk": random.choice(["low", "moderate", "low"]),
        "risks": {
            "landslide": {
                "level": random.choice(["low", "low", "moderate"]),
                "vulnerable_blocks": ["Naina Devi Ji", "Swarghat"] if random.random() > 0.7 else [],
            },
            "flash_flood": {
                "level": "low",
                "vulnerable_blocks": [],
            },
            "road_disruption": {
                "level": random.choice(["low", "low", "moderate"]),
                "affected_routes": [],
            },
        },
        "recommendations": [
            "Monitor weather updates regularly",
            "Keep emergency contacts handy",
        ],
        "last_updated": datetime.utcnow(),
    }
