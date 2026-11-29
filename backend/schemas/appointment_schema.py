from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime

class AppointmentCreate(BaseModel):
    patient_name: str = Field(..., example="Sarah Miller")
    patient_phone: str = Field(..., example="+1 (555) 782-9014")
    patient_email: Optional[str] = Field(None, example="sarah.m@example.com")
    doctor_id: str = Field(..., example="doc-1")
    doctor_name: str = Field(..., example="Dr. Elena Vance, MD, FACC")
    department: str = Field(..., example="Cardiology")
    appointment_date: str = Field(..., example="2026-11-05")
    appointment_time: str = Field(..., example="10:30 AM")
    visit_type: Optional[str] = Field("In-Person Consultation", example="In-Person Consultation")
    symptoms: Optional[str] = Field(None, example="Mild chest discomfort on exertion")
    urgency: Optional[str] = Field("Routine", example="Routine")

class AppointmentUpdate(BaseModel):
    status: Optional[str] = None
    appointment_date: Optional[str] = None
    appointment_time: Optional[str] = None

class AppointmentResponse(BaseModel):
    id: int
    appointment_id: str
    patient_name: str
    patient_phone: str
    patient_email: Optional[str]
    doctor_id: Optional[str]
    doctor_name: str
    department: str
    appointment_date: str
    appointment_time: str
    visit_type: Optional[str]
    symptoms: Optional[str]
    urgency: Optional[str]
    status: str
    created_at: datetime

    class Config:
        from_attributes = True
