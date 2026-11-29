from datetime import datetime
from sqlalchemy import Column, Integer, String, Text, DateTime, Boolean, ForeignKey, Float, JSON
from sqlalchemy.orm import relationship
from .connection import Base

class Doctor(Base):
    __tablename__ = "doctors"

    id = Column(String(50), primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    specialty = Column(String(100), nullable=False)
    department = Column(String(50), nullable=False, index=True)
    qualification = Column(String(100), nullable=False)
    experience_years = Column(Integer, default=5)
    rating = Column(Float, default=4.8)
    reviews_count = Column(Integer, default=120)
    is_on_duty = Column(Boolean, default=True)
    bio = Column(Text, nullable=True)
    available_slots = Column(JSON, default=list)

    # Relationships
    appointments = relationship("Appointment", back_populates="doctor")

class Patient(Base):
    __tablename__ = "patients"

    id = Column(Integer, primary_key=True, autoincrement=True, index=True)
    mrn = Column(String(50), unique=True, index=True, nullable=False) # Medical Record Number e.g. MRN-88219
    full_name = Column(String(100), nullable=False)
    age = Column(Integer, nullable=False)
    gender = Column(String(20), nullable=False)
    phone = Column(String(30), nullable=True)
    email = Column(String(100), nullable=True)
    blood_group = Column(String(10), default="O+")
    allergies = Column(Text, default="None documented")
    emergency_contact = Column(String(100), nullable=True)
    password_hash = Column(String(255), nullable=True)
    
    # Live Vitals Telemetry
    heart_rate = Column(Integer, default=74)
    spo2 = Column(Integer, default=98)
    blood_pressure = Column(String(20), default="120/78")
    blood_sugar = Column(Integer, default=95)
    status = Column(String(50), default="Stable")
    
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    appointments = relationship("Appointment", back_populates="patient")
    lab_reports = relationship("LabReport", back_populates="patient")

class Appointment(Base):
    __tablename__ = "appointments"

    id = Column(Integer, primary_key=True, autoincrement=True, index=True)
    appointment_id = Column(String(50), unique=True, index=True, nullable=False) # e.g. APT-89214
    patient_id = Column(Integer, ForeignKey("patients.id"), nullable=True)
    patient_name = Column(String(100), nullable=False)
    patient_phone = Column(String(30), nullable=False)
    patient_email = Column(String(100), nullable=True)
    
    doctor_id = Column(String(50), ForeignKey("doctors.id"), nullable=True)
    doctor_name = Column(String(100), nullable=False)
    department = Column(String(50), nullable=False)
    
    appointment_date = Column(String(30), nullable=False)
    appointment_time = Column(String(30), nullable=False)
    visit_type = Column(String(50), default="In-Person Consultation")
    symptoms = Column(Text, nullable=True)
    urgency = Column(String(30), default="Routine")
    status = Column(String(30), default="Confirmed") # Confirmed, Completed, Cancelled
    
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    doctor = relationship("Doctor", back_populates="appointments")
    patient = relationship("Patient", back_populates="appointments")

class TriageRecord(Base):
    __tablename__ = "triage_records"

    id = Column(Integer, primary_key=True, autoincrement=True, index=True)
    triage_id = Column(String(50), unique=True, index=True, nullable=False) # e.g. TR-5421
    patient_name = Column(String(100), default="Anonymous Patient")
    symptoms = Column(Text, nullable=False)
    urgency_level = Column(String(30), nullable=False) # CRITICAL, URGENT, ROUTINE
    urgency_label = Column(String(100), nullable=False)
    recommended_dept = Column(String(50), nullable=False)
    recommended_doctor_id = Column(String(50), nullable=True)
    reasoning_summary = Column(Text, nullable=False)
    possible_conditions = Column(JSON, default=list)
    first_aid_steps = Column(JSON, default=list)
    red_flags = Column(JSON, default=list)
    status = Column(String(30), default="Triaged") # Triaged, Escalated, Admitted, Discharged
    created_at = Column(DateTime, default=datetime.utcnow)

class LabReport(Base):
    __tablename__ = "lab_reports"

    id = Column(Integer, primary_key=True, autoincrement=True, index=True)
    report_id = Column(String(50), unique=True, index=True, nullable=False) # e.g. LAB-1042
    patient_id = Column(Integer, ForeignKey("patients.id"), nullable=True)
    patient_name = Column(String(100), nullable=False)
    test_name = Column(String(100), nullable=False) # e.g. Complete Blood Count (CBC)
    category = Column(String(50), default="Hematology")
    test_date = Column(String(30), nullable=False)
    overall_status = Column(String(50), default="Review Needed") # Normal, Review Needed, Critical
    test_results = Column(JSON, default=list) # Array of { metric, value, unit, reference, status }
    ai_interpretation = Column(Text, nullable=True)
    recommended_specialty = Column(String(50), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    patient = relationship("Patient", back_populates="lab_reports")

class EmergencyIncident(Base):
    __tablename__ = "emergency_incidents"

    id = Column(Integer, primary_key=True, autoincrement=True, index=True)
    dispatch_id = Column(String(50), unique=True, index=True, nullable=False) # e.g. SOS-91102
    caller_phone = Column(String(30), nullable=False)
    location = Column(String(200), default="Current GPS Location")
    chief_complaint = Column(Text, nullable=False)
    urgency = Column(String(30), default="CRITICAL LEVEL 1")
    dispatched_unit = Column(String(100), default="Medic Unit 4 & Trauma Bay A")
    eta_minutes = Column(Integer, default=6)
    status = Column(String(30), default="En Route") # En Route, On Scene, Resolved
    created_at = Column(DateTime, default=datetime.utcnow)
