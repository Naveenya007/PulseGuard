from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime

class PatientCreate(BaseModel):
    full_name: str
    age: int
    gender: str
    phone: Optional[str] = None
    email: Optional[str] = None
    blood_group: Optional[str] = "O+"
    allergies: Optional[str] = "None documented"
    emergency_contact: Optional[str] = None

class PatientRegister(BaseModel):
    full_name: str
    email: str
    password: str
    age: int
    gender: str
    phone: Optional[str] = None
    blood_group: Optional[str] = "O+"
    allergies: Optional[str] = "None documented"
    emergency_contact: Optional[str] = None

class PatientLogin(BaseModel):
    identifier: str # Email or MRN or Phone
    password: str

class PatientVitalsUpdate(BaseModel):
    heart_rate: Optional[int] = None
    spo2: Optional[int] = None
    blood_pressure: Optional[str] = None
    blood_sugar: Optional[int] = None
    status: Optional[str] = None

class PatientResponse(BaseModel):
    id: int
    mrn: str
    full_name: str
    age: int
    gender: str
    phone: Optional[str] = None
    email: Optional[str] = None
    blood_group: Optional[str] = None
    allergies: Optional[str] = None
    emergency_contact: Optional[str] = None
    heart_rate: int
    spo2: int
    blood_pressure: str
    blood_sugar: int
    status: str
    created_at: datetime

    class Config:
        from_attributes = True

class AuthResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    patient: PatientResponse
