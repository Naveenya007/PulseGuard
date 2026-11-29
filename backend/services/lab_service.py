from typing import List, Dict, Any
from schemas.lab_schema import LabReportCreate

def analyze_lab_report_data(payload: LabReportCreate) -> Dict[str, Any]:
    high_count = 0
    low_count = 0
    anomalies = []

    for item in payload.test_results:
        status = item.status.lower()
        if status == "high":
            high_count += 1
            anomalies.append(f"{item.metric} is elevated ({item.value} {item.unit}, normal: {item.reference})")
        elif status == "low":
            low_count += 1
            anomalies.append(f"{item.metric} is below normal range ({item.value} {item.unit}, normal: {item.reference})")

    if high_count + low_count == 0:
        overall_status = "Optimal / Normal"
        summary = "All evaluated parameters fall comfortably within standardized physiological reference ranges. Continue regular preventive health screenings."
        recommended_specialty = "internal_medicine"
    elif high_count + low_count <= 2:
        overall_status = "Review Needed"
        summary = f"Detected {len(anomalies)} borderline or mild metric variation(s): {'; '.join(anomalies)}. Outpatient follow-up with a clinical specialist is recommended."
        recommended_specialty = "internal_medicine"
    else:
        overall_status = "Clinical Follow-up Urgently Recommended"
        summary = f"Multiple abnormal diagnostic flags observed ({len(anomalies)} deviations). Formal physician consultation is advised to evaluate underlying etiologies."
        recommended_specialty = "emergency" if "troponin" in str(anomalies).lower() else "internal_medicine"

    return {
        "overall_status": overall_status,
        "summary": summary,
        "anomalies": anomalies,
        "recommended_specialty": recommended_specialty
    }
