from pydantic import BaseModel, Field
from typing import List, Optional, Any
from datetime import datetime

class ConditionHypothesis(BaseModel):
    name: str
    likelihood: str

class TriageRequest(BaseModel):
    symptoms: str = Field(..., example="I have severe throbbing headache with nausea and light sensitivity")
    patient_name: Optional[str] = "Anonymous Patient"
    age: Optional[int] = None
    gender: Optional[str] = None
    existing_conditions: Optional[str] = None

class TriageResponse(BaseModel):
    triage_id: str
    urgency: str # CRITICAL, URGENT, ROUTINE
    urgencyLabel: str
    badgeColor: str
    alertClass: str
    recommendedDept: str
    departmentName: str
    recommendedDoctorId: Optional[str] = None
    summary: str
    possibleConditions: List[ConditionHypothesis]
    firstAid: List[str]
    redFlags: List[str]
    suggestedQuestions: List[str]
    timestamp: datetime
    assistantMessage: str = ""
    assessmentSource: str = "rule_based_fallback"
    retrievedGuidelines: List[str] = Field(default_factory=list)
