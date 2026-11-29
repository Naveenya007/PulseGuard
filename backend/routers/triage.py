from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from database.connection import get_db
from database.models import TriageRecord
from schemas.triage_schema import TriageRequest, TriageResponse
from services.ai_service import perform_ai_triage
from services.rag_service import perform_rag_triage

router = APIRouter(prefix="/api/triage", tags=["AI Triage & Emergency"])

@router.post("/analyze", response_model=TriageResponse)
def analyze_symptoms(request: TriageRequest, db: Session = Depends(get_db)):
    rule_based_result = perform_ai_triage(request)
    triage_result = perform_rag_triage(request, rule_based_result)

    # Persist in database for the Clinical Queue
    db_record = TriageRecord(
        triage_id=triage_result.triage_id,
        patient_name=request.patient_name or "Anonymous Patient",
        symptoms=request.symptoms,
        urgency_level=triage_result.urgency,
        urgency_label=triage_result.urgencyLabel,
        recommended_dept=triage_result.recommendedDept,
        recommended_doctor_id=triage_result.recommendedDoctorId,
        reasoning_summary=triage_result.summary,
        possible_conditions=[c.model_dump() for c in triage_result.possibleConditions],
        first_aid_steps=triage_result.firstAid,
        red_flags=triage_result.redFlags,
        status="Triaged" if triage_result.urgency != "CRITICAL" else "Escalated to ER"
    )
    db.add(db_record)
    db.commit()
    db.refresh(db_record)

    return triage_result

@router.get("/queue")
def get_clinical_triage_queue(limit: int = 50, db: Session = Depends(get_db)):
    records = db.query(TriageRecord).order_by(TriageRecord.created_at.desc()).limit(limit).all()
    return records

@router.patch("/queue/{triage_id}/status")
def update_triage_status(triage_id: str, status: str, db: Session = Depends(get_db)):
    record = db.query(TriageRecord).filter(TriageRecord.triage_id == triage_id).first()
    if not record:
        raise HTTPException(status_code=404, detail="Triage record not found")
    record.status = status
    db.commit()
    db.refresh(record)
    return {"message": "Status updated successfully", "record": record}
