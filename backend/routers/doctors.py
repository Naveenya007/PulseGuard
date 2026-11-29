from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from database.connection import get_db
from database.models import Doctor

router = APIRouter(prefix="/api/doctors", tags=["Doctors & Specialists"])

@router.get("/")
def get_doctors(
    department: Optional[str] = Query(None, description="Filter by department"),
    on_duty_only: Optional[bool] = Query(False, description="Filter only on-duty doctors"),
    db: Session = Depends(get_db)
):
    query = db.query(Doctor)
    if department and department != "all":
        query = query.filter(Doctor.department == department)
    if on_duty_only:
        query = query.filter(Doctor.is_on_duty == True)
    
    return query.all()

@router.get("/{doctor_id}")
def get_doctor_by_id(doctor_id: str, db: Session = Depends(get_db)):
    doctor = db.query(Doctor).filter(Doctor.id == doctor_id).first()
    if not doctor:
        raise HTTPException(status_code=404, detail="Doctor not found")
    return doctor

@router.patch("/{doctor_id}/toggle-duty")
def toggle_doctor_duty(doctor_id: str, db: Session = Depends(get_db)):
    doctor = db.query(Doctor).filter(Doctor.id == doctor_id).first()
    if not doctor:
        raise HTTPException(status_code=404, detail="Doctor not found")
    
    doctor.is_on_duty = not doctor.is_on_duty
    db.commit()
    db.refresh(doctor)
    return {"message": f"Doctor status updated to {'On Duty' if doctor.is_on_duty else 'Off Duty'}", "is_on_duty": doctor.is_on_duty}
