import uuid
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from database.connection import get_db
from database.models import LabReport
from schemas.lab_schema import LabReportCreate, LabReportResponse
from services.lab_service import analyze_lab_report_data

router = APIRouter(prefix="/api/labs", tags=["Diagnostic Lab Analyzer"])

@router.post("/analyze", response_model=LabReportResponse)
def analyze_and_save_lab_report(payload: LabReportCreate, db: Session = Depends(get_db)):
    analysis = analyze_lab_report_data(payload)
    report_id = f"LAB-{uuid.uuid4().hex[:6].upper()}"

    db_lab = LabReport(
        report_id=report_id,
        patient_id=payload.patient_id,
        patient_name=payload.patient_name,
        test_name=payload.test_name,
        category=payload.category or "General Chemistry",
        test_date=payload.test_date or "Today",
        overall_status=analysis["overall_status"],
        test_results=[item.model_dump() for item in payload.test_results],
        ai_interpretation=payload.ai_interpretation or analysis["summary"],
        recommended_specialty=analysis["recommended_specialty"]
    )
    db.add(db_lab)
    db.commit()
    db.refresh(db_lab)
    return db_lab

@router.get("/", response_model=List[LabReportResponse])
def get_lab_reports(db: Session = Depends(get_db)):
    return db.query(LabReport).order_by(LabReport.created_at.desc()).all()

@router.get("/{report_id}", response_model=LabReportResponse)
def get_lab_report(report_id: str, db: Session = Depends(get_db)):
    lab = db.query(LabReport).filter(LabReport.report_id == report_id).first()
    if not lab:
        raise HTTPException(status_code=404, detail="Lab report not found")
    return lab
