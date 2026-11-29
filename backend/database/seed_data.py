from datetime import datetime, date
from .connection import SessionLocal, engine, Base
from .models import Doctor, Patient, Appointment, TriageRecord, LabReport, EmergencyIncident

def seed_database():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    try:
        # 1. Seed Doctors if none exist
        if db.query(Doctor).count() == 0:
            doctors = [
                Doctor(
                    id="doc-1",
                    name="Dr. Elena Vance, MD, FACC",
                    specialty="Cardiovascular Disease & Interventional Cardiology",
                    department="cardiology",
                    qualification="MD (Harvard Medical), Fellow American College of Cardiology",
                    experience_years=14,
                    rating=4.9,
                    reviews_count=214,
                    is_on_duty=True,
                    bio="Specializing in complex coronary interventions, heart failure management, and acute cardiac triage.",
                    available_slots=["09:00 AM", "10:30 AM", "01:30 PM", "03:00 PM"]
                ),
                Doctor(
                    id="doc-2",
                    name="Dr. Marcus Thorne, MD, PhD",
                    specialty="Cerebrovascular & Neurological Surgery",
                    department="neurology",
                    qualification="MD-PhD (Johns Hopkins), Board Certified Neurosurgeon",
                    experience_years=18,
                    rating=4.95,
                    reviews_count=320,
                    is_on_duty=True,
                    bio="Leader in migraine diagnostics, acute stroke interventions, and minimally invasive neurosurgery.",
                    available_slots=["10:00 AM", "11:45 AM", "02:00 PM", "04:15 PM"]
                ),
                Doctor(
                    id="doc-3",
                    name="Dr. Priya Patel, MD",
                    specialty="Orthopedic Trauma & Joint Reconstruction",
                    department="orthopedics",
                    qualification="MD (Stanford Medicine), Fellow AAOS",
                    experience_years=11,
                    rating=4.88,
                    reviews_count=180,
                    is_on_duty=True,
                    bio="Expert in fracture reduction, sports injuries, and robotic-assisted joint replacement.",
                    available_slots=["08:30 AM", "11:00 AM", "01:00 PM", "03:45 PM"]
                ),
                Doctor(
                    id="doc-4",
                    name="Dr. Julian Ross, MD, FAAP",
                    specialty="Pediatric Emergency & Critical Care",
                    department="pediatrics",
                    qualification="MD (Columbia University), Fellow AAP",
                    experience_years=12,
                    rating=4.92,
                    reviews_count=245,
                    is_on_duty=True,
                    bio="Dedicated to neonatal triage, pediatric acute respiratory distress, and child wellness.",
                    available_slots=["09:30 AM", "11:15 AM", "02:30 PM", "04:00 PM"]
                ),
                Doctor(
                    id="doc-5",
                    name="Dr. Sarah Jenkins, MD, FACEP",
                    specialty="Emergency Medicine & Trauma Resuscitation",
                    department="emergency",
                    qualification="MD (Baylor College of Medicine), Level 1 Trauma Lead",
                    experience_years=16,
                    rating=4.97,
                    reviews_count=410,
                    is_on_duty=True,
                    bio="Chief of Emergency Trauma Services. Over 15 years directing high-acuity life support.",
                    available_slots=["Immediate Walk-in", "Triage Fast-Track Bay A"]
                ),
                Doctor(
                    id="doc-6",
                    name="Dr. Arthur Sterling, MD",
                    specialty="Medical Oncology & Precision Hematology",
                    department="oncology",
                    qualification="MD (UCSF), ASCO Member",
                    experience_years=20,
                    rating=4.89,
                    reviews_count=195,
                    is_on_duty=False,
                    bio="Pioneer in targeted immunotherapy, molecular diagnostic profiling, and hematologic malignancies.",
                    available_slots=["09:00 AM", "01:00 PM", "02:30 PM"]
                )
            ]
            db.add_all(doctors)
            db.commit()
            print("Successfully seeded doctors.")

        # 2. Seed Default Patient
        if db.query(Patient).count() == 0:
            patient = Patient(
                mrn="MRN-88219",
                full_name="Sarah Miller",
                age=34,
                gender="Female",
                phone="+1 (555) 782-9014",
                email="sarah.miller@pulseguard-health.org",
                blood_group="O+",
                allergies="Penicillin, Sulfa drugs",
                emergency_contact="David Miller (Spouse) - +1 (555) 321-9988",
                heart_rate=74,
                spo2=98,
                blood_pressure="120/78",
                blood_sugar=95,
                status="Stable & Monitored"
            )
            db.add(patient)
            db.commit()
            print("Successfully seeded patient.")

        # 3. Seed Sample Appointments
        if db.query(Appointment).count() == 0:
            appointments = [
                Appointment(
                    appointment_id="APT-90412",
                    patient_name="Sarah Miller",
                    patient_phone="+1 (555) 782-9014",
                    patient_email="sarah.miller@pulseguard-health.org",
                    doctor_id="doc-1",
                    doctor_name="Dr. Elena Vance, MD, FACC",
                    department="Cardiology",
                    appointment_date=str(date.today()),
                    appointment_time="10:30 AM",
                    visit_type="In-Person Consultation",
                    symptoms="Routine 6-month cardiovascular follow-up",
                    urgency="Routine",
                    status="Confirmed"
                ),
                Appointment(
                    appointment_id="APT-90413",
                    patient_name="Robert Jenkins",
                    patient_phone="+1 (555) 234-8899",
                    patient_email="robert.j@example.com",
                    doctor_id="doc-3",
                    doctor_name="Dr. Priya Patel, MD",
                    department="Orthopedics",
                    appointment_date=str(date.today()),
                    appointment_time="01:00 PM",
                    visit_type="Follow-up Review",
                    symptoms="Right knee post-arthroscopy checkup",
                    urgency="Routine",
                    status="Confirmed"
                )
            ]
            db.add_all(appointments)
            db.commit()
            print("Successfully seeded appointments.")

        # 4. Seed Sample Triage Records for Clinical Queue
        if db.query(TriageRecord).count() == 0:
            triage_cases = [
                TriageRecord(
                    triage_id="TR-8101",
                    patient_name="Marcus Vance",
                    symptoms="Crushing retrosternal chest pain radiating to left jaw, diaphoresis, dyspnea",
                    urgency_level="CRITICAL",
                    urgency_label="Critical Emergency (Immediate ER)",
                    recommended_dept="emergency",
                    recommended_doctor_id="doc-5",
                    reasoning_summary="Classic presentation of Acute Coronary Syndrome. Elevated risk of STEMI.",
                    possible_conditions=[
                        {"name": "Acute Myocardial Infarction", "likelihood": "Critical Alert"},
                        {"name": "Unstable Angina", "likelihood": "Rule Out"}
                    ],
                    first_aid_steps=[
                        "Administer oxygen via nasal cannula 2L/min",
                        "Chew non-enteric coated Aspirin 325mg stat",
                        "Prepare crash cart and emergency 12-lead ECG"
                    ],
                    red_flags=["Radiating chest pain", "Diaphoresis", "Hypotension risk"],
                    status="Escalated to Trauma Bay"
                ),
                TriageRecord(
                    triage_id="TR-8102",
                    patient_name="Liam Henderson",
                    symptoms="Persistent fever of 102.8F for 48 hours, lethargy, reduced fluid intake in 4-year-old child",
                    urgency_level="URGENT",
                    urgency_label="Urgent Priority (Pediatric Fast-Track)",
                    recommended_dept="pediatrics",
                    recommended_doctor_id="doc-4",
                    reasoning_summary="High-grade febrile presentation in early pediatric age group with dehydration signs.",
                    possible_conditions=[
                        {"name": "Viral Enteritis / Upper Respiratory Infection", "likelihood": "Moderate High"},
                        {"name": "Occult Bacteremia / Otitis Media", "likelihood": "Clinical Exam Required"}
                    ],
                    first_aid_steps=[
                        "Administer pediatric antipyretic per body weight",
                        "Initiate oral rehydration solution in small, frequent sips"
                    ],
                    red_flags=["Temperature > 103F", "Stiff neck", "Lethargy with weak cry"],
                    status="Triaged"
                )
            ]
            db.add_all(triage_cases)
            db.commit()
            print("Successfully seeded triage records.")

        # 5. Seed Sample Lab Report
        if db.query(LabReport).count() == 0:
            lab = LabReport(
                report_id="LAB-1042",
                patient_name="Sarah Miller",
                test_name="Complete Blood Count (CBC) with Automated Differential",
                category="Hematology",
                test_date=str(date.today()),
                overall_status="Review Needed",
                test_results=[
                    {"metric": "WBC (White Blood Cells)", "value": "11.8", "unit": "x10^3/uL", "reference": "4.5 - 11.0", "status": "High"},
                    {"metric": "RBC (Red Blood Cells)", "value": "4.35", "unit": "x10^6/uL", "reference": "4.0 - 5.2", "status": "Normal"},
                    {"metric": "Hemoglobin", "value": "13.2", "unit": "g/dL", "reference": "12.0 - 16.0", "status": "Normal"},
                    {"metric": "Platelet Count", "value": "240", "unit": "x10^3/uL", "reference": "150 - 450", "status": "Normal"},
                    {"metric": "Neutrophils %", "value": "74", "unit": "%", "reference": "40 - 70", "status": "High"}
                ],
                ai_interpretation="Mild leukocytosis with mild neutrophilia identified. This typically suggests a resolving inflammatory response, mild bacterial infection, or acute physiological stress. No acute hematologic malignancy signs detected.",
                recommended_specialty="internal_medicine"
            )
            db.add(lab)
            db.commit()
            print("Successfully seeded lab reports.")

    except Exception as e:
        db.rollback()
        print(f"Error during seeding: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    seed_database()
