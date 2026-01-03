"""
Samiksha Backend - Database Session Management (POC)
For POC, we use SQLite or skip DB connection if not needed.
"""
from typing import Generator

# POC: Using mock data, no real database needed
# Uncomment below for production with PostgreSQL

# from sqlalchemy import create_engine
# from sqlalchemy.orm import sessionmaker, Session
# from app.core.config import get_settings
# settings = get_settings()
# engine = create_engine(settings.DATABASE_URL, pool_pre_ping=True)
# SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


def get_db():
    """
    Dependency placeholder for database session.
    POC uses mock data, so this returns None.
    """
    yield None
