import uuid
import re
from datetime import datetime
from config import settings
from schemas.triage_schema import TriageRequest, TriageResponse, ConditionHypothesis

def perform_ai_triage(request: TriageRequest) -> TriageResponse:
    text = (request.symptoms or "").lower()
    triage_id = f"TR-{uuid.uuid4().hex[:6].upper()}"

    def symptom_reported(phrase: str) -> bool:
        index = text.find(phrase)
        if index < 0:
            return False
        prefix = text[max(0, index - 24):index]
        return re.search(r"\b(?:no|not|without|denies|denied)\s+(?:(?:any|a|the)\s+)?$", prefix) is None

    # 1. Critical Emergency Red Flags (Cardiac, Stroke, Anaphylaxis, Severe Trauma)
    is_cardiac = (
        ("chest" in text and any(w in text for w in ["pain", "tight", "pressure", "crushing", "heaviness"])) or
        ("heart" in text and any(w in text for w in ["attack", "racing", "pounding"])) or
        ("shortness of breath" in text and "chest" in text)
    )

    is_stroke = any(phrase in text for phrase in [
        "slurred speech", "face drooping", "arm weak", "sudden numbness", "can't speak", "stroke"
    ])

    is_anaphylaxis = (
        ("throat" in text and any(w in text for w in ["closing", "swelling"])) or
        "swollen tongue" in text or "difficulty breathing after eating" in text
    )

    emergency_warning_signs = [
        "stiff neck",
        "rash that does not fade",
        "non-blanching rash",
        "non blanching rash",
        "seizure",
        "difficult to wake",
        "hard to wake",
        "not responding",
        "confusion",
        "confused",
        "difficulty breathing",
        "trouble breathing",
        "cannot breathe",
        "blue lips",
        "blue or grey lips",
        "uncontrolled bleeding",
    ]
    reported_emergency_signs = [
        sign for sign in emergency_warning_signs if symptom_reported(sign)
    ]

    if is_cardiac or is_stroke or is_anaphylaxis or reported_emergency_signs:
        condition_name = (
            "Acute Coronary Syndrome (Myocardial Infarction / Angina)" if is_cardiac
            else "Acute Ischemic Stroke (CVA)" if is_stroke
            else "Systemic Anaphylaxis" if is_anaphylaxis
            else "Emergency warning sign requiring immediate assessment"
        )
        return TriageResponse(
            triage_id=triage_id,
            urgency="CRITICAL",
            urgencyLabel="Critical Emergency (Immediate ER)",
            badgeColor="bg-red-500 text-white",
            alertClass="border-red-500 bg-red-50 text-red-900",
            recommendedDept="emergency",
            departmentName="Emergency & Trauma Level 1",
            recommendedDoctorId="doc-5",
            summary=(
                "Potential high-acuity emergency warning sign detected. Immediate professional "
                "medical assessment is required."
            ),
            possibleConditions=[
                ConditionHypothesis(name=condition_name, likelihood="High Priority Alert"),
                ConditionHypothesis(name="Unstable Cardiopulmonary Compromise", likelihood="Rule Out Immediately")
            ],
            firstAid=[
                "Contact your local emergency services now or use the Hospital Emergency SOS.",
                "Stay with the person and follow the emergency dispatcher's instructions.",
                "Do not give food, drink, or medication unless an emergency professional advises it.",
                "Do not delay urgent care to continue this chat."
            ],
            redFlags=reported_emergency_signs or [
                "Chest pain or pressure, trouble breathing, or blue lips",
                "Sudden weakness, facial drooping, or slurred speech",
                "Confusion, seizure, or difficulty waking"
            ],
            suggestedQuestions=[
                "When did the warning signs start, and are they getting worse?",
                "What emergency symptoms should the responder know about?",
                "What medical conditions or allergies should be shared with responders?"
            ],
            timestamp=datetime.utcnow()
        )

    # 2. Neurological / Severe Headache
    if any(w in text for w in ["headache", "migraine", "aura", "concussion", "dizzy", "vertigo"]):
        is_severe = any(w in text for w in ["worst headache", "thunderclap", "stiff neck", "vomiting"])
        return TriageResponse(
            triage_id=triage_id,
            urgency="URGENT" if is_severe else "ROUTINE",
            urgencyLabel="Urgent Priority (Neurology Consult)" if is_severe else "Routine Specialist Evaluation",
            badgeColor="bg-amber-500 text-white" if is_severe else "bg-emerald-500 text-white",
            alertClass="border-amber-500 bg-amber-50 text-amber-900" if is_severe else "border-teal-500 bg-teal-50 text-teal-900",
            recommendedDept="neurology",
            departmentName="Neurology & Neurosciences",
            recommendedDoctorId="doc-2",
            summary="Neuro-vascular symptoms detected. Clinical evaluation advised to assess intracranial etiologies.",
            possibleConditions=[
                ConditionHypothesis(name="Acute Migraine with Aura / Cluster Headache", likelihood="Probable (72%)"),
                ConditionHypothesis(name="Tension-Type Vascular Cephalea", likelihood="Differential"),
                ConditionHypothesis(name="Subarachnoid Bleed / Intracranial Pressure", likelihood="Rule Out if Thunderclap")
            ],
            firstAid=[
                "Rest in a quiet, dark room away from screens and bright light.",
                "Apply cold gel compress to the forehead or back of neck.",
                "Maintain oral hydration with electrolyte solution."
            ],
            redFlags=[
                "Sudden peak intensity within seconds ('thunderclap')",
                "High fever with stiff neck and confusion",
                "Sudden loss of visual field or persistent motor weakness"
            ],
            suggestedQuestions=[
                "Does my presentation warrant an urgent non-contrast CT or MRI of the brain?",
                "Are triptans or CGRP receptor antagonists recommended?",
                "Should prophylactic headache therapy be initiated?"
            ],
            timestamp=datetime.utcnow()
        )

    # 3. Orthopedics / Musculoskeletal
    if any(w in text for w in ["bone", "fracture", "joint", "knee", "shoulder", "sprain", "swelling", "back pain"]):
        return TriageResponse(
            triage_id=triage_id,
            urgency="ROUTINE",
            urgencyLabel="Orthopedic Specialist Evaluation",
            badgeColor="bg-blue-600 text-white",
            alertClass="border-blue-500 bg-blue-50 text-blue-900",
            recommendedDept="orthopedics",
            departmentName="Orthopedics & Joint Reconstruction",
            recommendedDoctorId="doc-3",
            summary="Musculoskeletal / structural joint presentation detected. Radiography and orthopedic consult recommended.",
            possibleConditions=[
                ConditionHypothesis(name="Ligamentous Strain / Joint Sprain", likelihood="Probable (65%)"),
                ConditionHypothesis(name="Meniscal Tear or Tendinopathy", likelihood="Differential"),
                ConditionHypothesis(name="Non-displaced Stress Fracture", likelihood="Investigate via X-Ray")
            ],
            firstAid=[
                "Implement R.I.C.E. protocol: Rest, Ice, Compression, Elevation.",
                "Avoid weight-bearing on the affected joint if pain is acute.",
                "Use an elastic support bandage without compromising circulation."
            ],
            redFlags=[
                "Inability to bear weight for more than 4 consecutive steps",
                "Obvious visible angular deformity or bone protrusion",
                "Loss of distal pulse or cold sensation in the toes/fingers"
            ],
            suggestedQuestions=[
                "Are weight-bearing X-rays or an MRI necessary?",
                "Is physical therapy and bracing sufficient vs surgical repair?",
                "What non-steroidal anti-inflammatory regimen is safest?"
            ],
            timestamp=datetime.utcnow()
        )

    # 4. Pediatrics
    if any(w in text for w in ["child", "baby", "pediatric", "toddler", "infant", "fever in kid"]):
        return TriageResponse(
            triage_id=triage_id,
            urgency="URGENT",
            urgencyLabel="Pediatric Fast-Track",
            badgeColor="bg-purple-600 text-white",
            alertClass="border-purple-500 bg-purple-50 text-purple-900",
            recommendedDept="pediatrics",
            departmentName="Pediatrics & Child Wellness",
            recommendedDoctorId="doc-4",
            summary="Pediatric symptom cluster detected. Pediatrician assessment recommended to verify hydration and vitals.",
            possibleConditions=[
                ConditionHypothesis(name="Pediatric Viral Syndrome / Upper Airway Infection", likelihood="Probable (68%)"),
                ConditionHypothesis(name="Acute Otitis Media / Streptococcal Pharyngitis", likelihood="Differential"),
                ConditionHypothesis(name="Febrile Dehydration", likelihood="Monitor Closely")
            ],
            firstAid=[
                "Offer small, frequent sips of oral electrolyte maintenance solution.",
                "Administer age/weight-adjusted antipyretic (paracetamol/ibuprofen) per pediatrician guidelines.",
                "Keep child in light, breathable cotton clothing."
            ],
            redFlags=[
                "Inconsolable crying or extreme lethargy with poor eye contact",
                "Fever exceeding 104°F or fever in infants under 3 months",
                "Sunken fontanelle or fewer than 3 wet diapers in 24 hours"
            ],
            suggestedQuestions=[
                "Does my child require a rapid strep test or urinalysis?",
                "What is the exact dosage of antipyretics by current weight in kg?",
                "What are the specific parameters requiring immediate emergency return?"
            ],
            timestamp=datetime.utcnow()
        )

    # Default General Triage
    return TriageResponse(
        triage_id=triage_id,
        urgency="ROUTINE",
        urgencyLabel="General Outpatient Consultation",
        badgeColor="bg-teal-600 text-white",
        alertClass="border-teal-500 bg-teal-50 text-teal-900",
        recommendedDept="internal_medicine",
        departmentName="Internal Medicine & Primary Care",
        recommendedDoctorId="doc-1",
        summary="Symptoms indicate a stable, non-emergent presentation suitable for an outpatient specialist consultation.",
        possibleConditions=[
            ConditionHypothesis(name="General Clinical Evaluation Required", likelihood="Moderate"),
            ConditionHypothesis(name="Self-Limiting Metabolic / Viral Syndrome", likelihood="Differential")
        ],
        firstAid=[
            "Maintain balanced hydration and adequate rest.",
            "Log your daily temperature and symptom duration.",
            "Avoid strenuous physical exertion until evaluated."
        ],
        redFlags=[
            "Sudden severe worsening of symptoms or high continuous fever",
            "Development of chest tightness or difficulty catching your breath",
            "New onset confusion, syncope, or severe uncontrollable pain"
        ],
        suggestedQuestions=[
            "What baseline screening or laboratory tests are recommended?",
            "Could my symptoms relate to dietary or lifestyle factors?",
            "What is the recommended follow-up timeline?"
        ],
        timestamp=datetime.utcnow()
    )
