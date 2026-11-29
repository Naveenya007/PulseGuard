from .appointment_schema import AppointmentCreate, AppointmentResponse, AppointmentUpdate
from .triage_schema import TriageRequest, TriageResponse
from .patient_schema import PatientCreate, PatientResponse, PatientVitalsUpdate
from .lab_schema import LabReportCreate, LabReportResponse

__all__ = [
    "AppointmentCreate",
    "AppointmentResponse",
    "AppointmentUpdate",
    "TriageRequest",
    "TriageResponse",
    "PatientCreate",
    "PatientResponse",
    "PatientVitalsUpdate",
    "LabReportCreate",
    "LabReportResponse"
]
