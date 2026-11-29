import uuid
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session
from typing import List, Optional
from database.connection import get_db
from database.models import EmergencyIncident

router = APIRouter(prefix="/api/emergency", tags=["Emergency Trauma & SOS"])

class EmergencyAlertRequest(BaseModel):
    caller_phone: str = Field(..., example="+1 (555) 911-0021")
    location: Optional[str] = "Current GPS Coordinates"
    chief_complaint: str = Field(..., example="Severe acute chest pain with loss of consciousness")

@router.post("/dispatch")
def trigger_emergency_dispatch(payload: EmergencyAlertRequest, db: Session = Depends(get_db)):
    dispatch_id = f"SOS-{uuid.uuid4().hex[:6].upper()}"

    incident = EmergencyIncident(
        dispatch_id=dispatch_id,
        caller_phone=payload.caller_phone,
        location=payload.location or "PulseGuard Emergency Geolocation",
        chief_complaint=payload.chief_complaint,
        urgency="CRITICAL LEVEL 1",
        dispatched_unit="Mobile ALS Paramedic Unit 4 & Trauma Bay Alpha",
        eta_minutes=5,
        status="En Route"
    )
    db.add(incident)
    db.commit()
    db.refresh(incident)

    return {
        "status": "DISPATCH_CONFIRMED",
        "dispatch_id": dispatch_id,
        "eta": "5 minutes",
        "dispatched_unit": incident.dispatched_unit,
        "instructions": [
            "Keep patient seated or in lateral recovery position.",
            "Do NOT move the patient if spinal injury is suspected.",
            "Keep phone line open for incoming dispatch paramedic instructions.",
            "Turn on porch/entrance light if calling from a residential address."
        ]
    }

@router.get("/incidents")
def list_emergency_incidents(db: Session = Depends(get_db)):
    return db.query(EmergencyIncident).order_by(EmergencyIncident.created_at.desc()).all()
