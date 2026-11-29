import uvicorn
from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from config import settings
from database.connection import engine, Base
from database.seed_data import seed_database
from routers import (
    triage_router,
    appointments_router,
    doctors_router,
    patients_router,
    lab_reports_router,
    emergency_router
)

# 1. Initialize Tables
Base.metadata.create_all(bind=engine)

# 2. Instantiate App
app = FastAPI(
    title=settings.PROJECT_NAME,
    description="Autonomous Hospital Assistant & Clinical Intelligence Backend API",
    version="1.0.0"
)

# 3. Configure CORS for Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 4. Include Modular Routers
app.include_router(triage_router)
app.include_router(appointments_router)
app.include_router(doctors_router)
app.include_router(patients_router)
app.include_router(lab_reports_router)
app.include_router(emergency_router)

@app.on_event("startup")
def on_startup():
    print("[INFO] Initializing Hospital Database & Seeding Initial Doctors/Records...")
    seed_database()
    print("[INFO] PulseGuard Hospital Assistant Backend API is Ready.")

@app.get("/health")
def health_check():
    return {
        "service": settings.PROJECT_NAME,
        "status": "Healthy & Online",
        "emergency_dispatch_active": True,
        "rag_enabled": True,
        "gemini_configured": bool(settings.GEMINI_API_KEY),
        "docs_url": "/docs"
    }

frontend_dist = Path(__file__).resolve().parent.parent / "frontend" / "dist"
if frontend_dist.is_dir():
    app.mount("/", StaticFiles(directory=frontend_dist, html=True), name="frontend")

if __name__ == "__main__":
    uvicorn.run("main:app", host=settings.HOST, port=settings.PORT, reload=True)
