"""
Samiksha Backend - Authentication API Routes
"""
from datetime import timedelta
from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.core.config import get_settings
from app.core.security import (
    create_access_token, verify_password, get_password_hash, 
    get_current_user
)
from app.db.session import get_db

settings = get_settings()
router = APIRouter()


class LoginRequest(BaseModel):
    username: str
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    expires_in: int
    user: dict


class UserInfo(BaseModel):
    username: str
    role: str


# POC: Demo users (in production, use database)
DEMO_USERS = {
    "dc_bilaspur": {
        "password": "samiksha2026",
        "role": "dc",
        "full_name": "District Collector, Bilaspur",
    },
    "adm_bilaspur": {
        "password": "samiksha2026",
        "role": "adm",
        "full_name": "Additional District Magistrate",
    },
    "viewer": {
        "password": "samiksha2026",
        "role": "viewer",
        "full_name": "CM Office Viewer",
    },
    "admin": {
        "password": "admin2026",
        "role": "admin",
        "full_name": "System Admin",
    },
}


@router.post("/login", response_model=TokenResponse)
async def login(request: LoginRequest):
    """
    Login and get access token.
    
    POC Demo Credentials:
    - dc_bilaspur / samiksha2026 (DC role)
    - adm_bilaspur / samiksha2026 (ADM role)
    - viewer / samiksha2026 (Viewer role)
    - admin / admin2026 (Admin role)
    """
    user = DEMO_USERS.get(request.username)
    if not user or request.password != user["password"]:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token = create_access_token(
        data={"sub": request.username, "role": user["role"]},
        expires_delta=timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES),
    )
    
    return TokenResponse(
        access_token=access_token,
        expires_in=settings.ACCESS_TOKEN_EXPIRE_MINUTES * 60,
        user={
            "username": request.username,
            "role": user["role"],
            "full_name": user["full_name"],
        },
    )


@router.get("/me", response_model=UserInfo)
async def get_me(current_user: dict = Depends(get_current_user)):
    """Get current user info from token."""
    return UserInfo(
        username=current_user["username"],
        role=current_user["role"],
    )


@router.post("/logout")
async def logout(current_user: dict = Depends(get_current_user)):
    """
    Logout (client-side token invalidation).
    In a full implementation, add token to blacklist.
    """
    return {"message": "Logged out successfully"}
