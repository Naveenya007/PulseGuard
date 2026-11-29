import uuid
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from database.connection import get_db
from database.models import Appointment
from schemas.appointment_schema import AppointmentCreate, AppointmentResponse, AppointmentUpdate

router = APIRouter(prefix="/api/appointments", tags=["Appointments"])

@router.post("/", response_model=AppointmentResponse)
def create_appointment(payload: AppointmentCreate, db: Session = Depends(get_db)):
    appointment_id = f"APT-{uuid.uuid4().hex[:6].upper()}"

    appointment = Appointment(
        appointment_id=appointment_id,
        patient_name=payload.patient_name,
        patient_phone=payload.patient_phone,
        patient_email=payload.patient_email,
        doctor_id=payload.doctor_id,
        doctor_name=payload.doctor_name,
        department=payload.department,
        appointment_date=payload.appointment_date,
        appointment_time=payload.appointment_time,
        visit_type=payload.visit_type or "In-Person Consultation",
        symptoms=payload.symptoms,
        urgency=payload.urgency or "Routine",
        status="Confirmed"
    )
    db.add(appointment)
    db.commit()
    db.refresh(appointment)
    return appointment

@router.get("/", response_model=List[AppointmentResponse])
def list_appointments(db: Session = Depends(get_db)):
    return db.query(Appointment).order_by(Appointment.created_at.desc()).all()

@router.get("/{appointment_id}", response_model=AppointmentResponse)
def get_appointment(appointment_id: str, db: Session = Depends(get_db)):
    appointment = db.query(Appointment).filter(Appointment.appointment_id == appointment_id).first()
    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")
    return appointment

@router.patch("/{appointment_id}", response_model=AppointmentResponse)
def update_appointment(appointment_id: str, payload: AppointmentUpdate, db: Session = Depends(get_db)):
    appointment = db.query(Appointment).filter(Appointment.appointment_id == appointment_id).first()
    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")

    if payload.status:
        appointment.status = payload.status
    if payload.appointment_date:
        appointment.appointment_date = payload.appointment_date
    if payload.appointment_time:
        appointment.appointment_time = payload.appointment_time

    db.commit()
    db.refresh(appointment)
    return appointment

@router.delete("/{appointment_id}")
def cancel_appointment(appointment_id: str, db: Session = Depends(get_db)):
    appointment = db.query(Appointment).filter(Appointment.appointment_id == appointment_id).first()
    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")
    
    appointment.status = "Cancelled"
    db.commit()
    return {"message": "Appointment cancelled successfully", "appointment_id": appointment_id}
