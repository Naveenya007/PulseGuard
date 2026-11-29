from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime

class LabMetric(BaseModel):
    metric: str
    value: str
    unit: str
    reference: str
    status: str # Normal, High, Low, Critical

class LabReportCreate(BaseModel):
    patient_id: Optional[int] = None
    patient_name: str
    test_name: str
    category: Optional[str] = "General"
    test_date: Optional[str] = None
    test_results: List[LabMetric]
    ai_interpretation: Optional[str] = None
    recommended_specialty: Optional[str] = None

class LabReportResponse(BaseModel):
    id: int
    report_id: str
    patient_name: str
    test_name: str
    category: str
    test_date: str
    overall_status: str
    test_results: List[Dict[str, Any]]
    ai_interpretation: Optional[str]
    recommended_specialty: Optional[str]
    created_at: datetime

    class Config:
        from_attributes = True
