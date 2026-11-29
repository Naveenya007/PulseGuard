import hashlib
import random
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import or_
from typing import List
from database.connection import get_db
from database.models import Patient
from schemas.patient_schema import (
    PatientCreate, 
    PatientResponse, 
    PatientVitalsUpdate, 
    PatientRegister, 
    PatientLogin, 
    AuthResponse
)

router = APIRouter(prefix="/api/patients", tags=["Patients & Auth"])

def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode("utf-8")).hexdigest()

def generate_mrn() -> str:
    return f"PG-{random.randint(100000, 999999)}-X"

@router.post("/register", response_model=AuthResponse, status_code=status.HTTP_201_CREATED)
def register_patient(payload: PatientRegister, db: Session = Depends(get_db)):
    # Check if email is already registered
    existing_patient = db.query(Patient).filter(Patient.email.ilike(payload.email)).first()
    if existing_patient:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST, 
            detail="A patient with this email address already exists. Please log in instead."
        )

    # Generate unique MRN
    new_mrn = generate_mrn()
    while db.query(Patient).filter(Patient.mrn == new_mrn).first():
        new_mrn = generate_mrn()

    new_patient = Patient(
        mrn=new_mrn,
        full_name=payload.full_name.strip(),
        email=payload.email.strip().lower(),
        password_hash=hash_password(payload.password),
        age=payload.age,
        gender=payload.gender,
        phone=payload.phone,
        blood_group=payload.blood_group or "O+",
        allergies=payload.allergies or "None documented",
        emergency_contact=payload.emergency_contact,
        heart_rate=72,
        spo2=99,
        blood_pressure="120/80",
        blood_sugar=92,
        status="Registered & Active"
    )

    db.add(new_patient)
    db.commit()
    db.refresh(new_patient)

    # Simulated auth token
    token = f"pulseguard_token_{new_patient.id}_{hash_password(new_patient.mrn)[:16]}"
    return {
        "access_token": token,
        "token_type": "bearer",
        "patient": new_patient
    }

@router.post("/login", response_model=AuthResponse)
def login_patient(payload: PatientLogin, db: Session = Depends(get_db)):
    identifier = payload.identifier.strip()
    hashed = hash_password(payload.password)

    # Look up by email, MRN, or phone
    patient = db.query(Patient).filter(
        or_(
            Patient.email.ilike(identifier),
            Patient.mrn.ilike(identifier),
            Patient.phone == identifier
        )
    ).first()

    if not patient:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials. Patient profile not found."
        )

    # Check password if password_hash is set; allow standard default password for seed patients
    if patient.password_hash:
        if patient.password_hash != hashed:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Incorrect password. Please verify and try again."
            )
    else:
        # For pre-seeded demo records without password_hash, set their password
        patient.password_hash = hashed
        db.commit()

    token = f"pulseguard_token_{patient.id}_{hash_password(patient.mrn)[:16]}"
    return {
        "access_token": token,
        "token_type": "bearer",
        "patient": patient
    }

@router.get("/", response_model=List[PatientResponse])
def get_patients(db: Session = Depends(get_db)):
    return db.query(Patient).all()

@router.get("/{mrn}", response_model=PatientResponse)
def get_patient_by_mrn(mrn: str, db: Session = Depends(get_db)):
    patient = db.query(Patient).filter(Patient.mrn == mrn).first()
    if not patient:
        raise HTTPException(status_code=404, detail="Patient record not found")
    return patient

@router.patch("/{mrn}/vitals", response_model=PatientResponse)
def update_patient_vitals(mrn: str, vitals: PatientVitalsUpdate, db: Session = Depends(get_db)):
    patient = db.query(Patient).filter(Patient.mrn == mrn).first()
    if not patient:
        raise HTTPException(status_code=404, detail="Patient record not found")

    if vitals.heart_rate is not None:
        patient.heart_rate = vitals.heart_rate
    if vitals.spo2 is not None:
        patient.spo2 = vitals.spo2
    if vitals.blood_pressure is not None:
        patient.blood_pressure = vitals.blood_pressure
    if vitals.blood_sugar is not None:
        patient.blood_sugar = vitals.blood_sugar
    if vitals.status is not None:
        patient.status = vitals.status

    db.commit()
    db.refresh(patient)
    return patient
