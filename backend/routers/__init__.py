from .triage import router as triage_router
from .appointments import router as appointments_router
from .doctors import router as doctors_router
from .patients import router as patients_router
from .lab_reports import router as lab_reports_router
from .emergency import router as emergency_router

__all__ = [
    "triage_router",
    "appointments_router",
    "doctors_router",
    "patients_router",
    "lab_reports_router",
    "emergency_router"
]
