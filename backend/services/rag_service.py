import json
import logging
import re
from pathlib import Path
from typing import Literal

from google import genai
from google.genai import errors, types
from httpx2 import RequestError
from pydantic import BaseModel, ValidationError

from config import settings
from schemas.triage_schema import ConditionHypothesis, TriageRequest, TriageResponse

logger = logging.getLogger(__name__)
GUIDELINES_PATH = Path(__file__).resolve().parents[1] / "knowledge_base" / "clinical_guidelines.json"

_STOP_WORDS = {
    "about", "after", "and", "are", "been", "but", "for", "from", "have", "having",
    "here", "how", "into", "its", "just", "like", "more", "not", "our", "please",
    "some", "that", "the", "their", "them", "there", "this", "was", "were", "what",
    "when", "where", "which", "with", "would", "your",
}
_SYNONYMS = {
    "temperature": "fever",
    "hot": "fever",
    "breathless": "breathing",
    "breathlessness": "breathing",
    "shortness": "breathing",
    "child": "children",
    "baby": "infant",
    "babies": "infant",
}


class GroundedTriage(BaseModel):
    urgency: Literal["CRITICAL", "URGENT", "ROUTINE"]
    recommendedDept: Literal[
        "emergency", "cardiology", "neurology", "orthopedics", "pediatrics", "internal_medicine"
    ]
    summary: str
    possibleConditions: list[ConditionHypothesis]
    firstAid: list[str]
    redFlags: list[str]
    suggestedQuestions: list[str]
    assistantMessage: str


def _tokens(text: str) -> set[str]:
    words = re.findall(r"[a-z0-9]+", text.lower())
    return {_SYNONYMS.get(word, word) for word in words if len(word) > 2 and word not in _STOP_WORDS}


def _load_chunks() -> list[dict[str, str]]:
    with GUIDELINES_PATH.open(encoding="utf-8") as file:
        guidelines = json.load(file)
    chunks = guidelines.get("clinical_guidance", [])
    if not isinstance(chunks, list):
        raise ValueError("clinical_guidance in the guideline knowledge base must be a list")
    return chunks


def retrieve_guidelines(query: str, limit: int = 3) -> list[dict[str, str]]:
    """Rank the local clinical-guideline chunks by query-term relevance."""
    query_tokens = _tokens(query)
    scored_chunks = []
    chunks = _load_chunks()
    for chunk in chunks:
        content = f"{chunk['title']} {chunk['content']}"
        overlap = query_tokens & _tokens(content)
        if overlap:
            score = len(overlap) / max(len(_tokens(content)) ** 0.5, 1)
            scored_chunks.append((score, chunk))
    scored_chunks.sort(key=lambda item: item[0], reverse=True)
    if not scored_chunks:
        general_guidance = next(
            (chunk for chunk in chunks if chunk["id"] == "general-symptom-safety"),
            None,
        )
        return [general_guidance] if general_guidance else []
    return [chunk for _, chunk in scored_chunks[:limit]]


def _rule_based_fallback(
    result: TriageResponse,
    source: str,
    retrieved: list[dict[str, str]],
) -> TriageResponse:
    result.assessmentSource = source
    result.retrievedGuidelines = [
        f"{chunk['title']} — {chunk['source']}" for chunk in retrieved
    ]
    if not result.assistantMessage:
        if result.urgency == "CRITICAL":
            result.assistantMessage = (
                "Your symptoms may indicate a medical emergency. Contact your local emergency "
                "services now; this chat cannot replace urgent medical care."
            )
        else:
            result.assistantMessage = (
                "This is a preliminary symptom assessment, not a diagnosis. Please seek professional "
                "medical advice if symptoms persist, worsen, or concern you."
            )
    return result


def perform_rag_triage(request: TriageRequest, rule_based: TriageResponse) -> TriageResponse:
    retrieved = retrieve_guidelines(request.symptoms)

    if rule_based.urgency == "CRITICAL":
        return _rule_based_fallback(rule_based, "rule_based_safety", retrieved)

    if not settings.GEMINI_API_KEY:
        logger.warning("Gemini API key is not configured; using deterministic triage fallback.")
        return _rule_based_fallback(rule_based, "rule_based_fallback", retrieved)

    context = "\n\n".join(
        f"[{chunk['id']}] {chunk['title']}\n{chunk['content']}\nSource: {chunk['source']}"
        for chunk in retrieved
    )
    prompt = (
        f"Patient age: {request.age if request.age is not None else 'not provided'}\n"
        f"Patient gender: {request.gender or 'not provided'}\n"
        f"Existing conditions: {request.existing_conditions or 'not provided'}\n"
        f"Reported symptoms: {request.symptoms}\n\n"
        f"Retrieved clinical guideline passages:\n{context or 'No matching passage was found.'}"
    )
    system_instruction = (
        "You are a cautious symptom-triage assistant, not a doctor. Use only the retrieved passages "
        "for clinical guidance, clearly say when the evidence is limited, and never claim a confirmed "
        "diagnosis. Do not prescribe medication or give a dosage. Return concise, plain-language "
        "advice and a structured triage assessment. Choose one supported department. Treat emergency "
        "warning signs conservatively. possibleConditions must be possibilities, not diagnoses, and "
        "likelihood must not contain invented percentages. Do not include patient identifiers."
    )

    try:
        with genai.Client(
            api_key=settings.GEMINI_API_KEY,
            http_options=types.HttpOptions(timeout=15_000),
        ) as client:
            response = client.models.generate_content(
                model=settings.AI_MODEL,
                contents=prompt,
                config=types.GenerateContentConfig(
                    system_instruction=system_instruction,
                    temperature=0.2,
                    response_mime_type="application/json",
                    response_schema=GroundedTriage,
                ),
            )
        generated = response.parsed
        if generated is None:
            if not response.text:
                raise ValueError("Gemini returned an empty assessment")
            generated = json.loads(response.text)
        assessment = GroundedTriage.model_validate(generated)
    except (
        errors.APIError,
        RequestError,
        ValidationError,
        json.JSONDecodeError,
        ValueError,
    ) as error:
        logger.warning("Gemini RAG assessment failed; using deterministic triage fallback: %s", error)
        return _rule_based_fallback(rule_based, "rule_based_fallback", retrieved)

    urgency_rank = {"ROUTINE": 0, "URGENT": 1, "CRITICAL": 2}
    if urgency_rank[assessment.urgency] < urgency_rank[rule_based.urgency]:
        logger.warning(
            "Gemini returned lower urgency (%s) than deterministic triage (%s); preserving rule-based result.",
            assessment.urgency,
            rule_based.urgency,
        )
        return _rule_based_fallback(rule_based, "rule_based_safety", retrieved)

    departments = {
        "emergency": ("Emergency & Trauma Level 1", "doc-5"),
        "cardiology": ("Cardiology & Heart Center", "doc-1"),
        "neurology": ("Neurology & Neurosciences", "doc-2"),
        "orthopedics": ("Orthopedics & Joint Reconstruction", "doc-3"),
        "pediatrics": ("Pediatrics & Child Wellness", "doc-4"),
        "internal_medicine": ("Internal Medicine & Primary Care", "doc-1"),
    }
    labels = {
        "CRITICAL": ("Critical Emergency (Immediate ER)", "bg-red-500 text-white", "border-red-500 bg-red-50 text-red-900"),
        "URGENT": ("Urgent Priority (Prompt Evaluation)", "bg-amber-500 text-white", "border-amber-500 bg-amber-50 text-amber-900"),
        "ROUTINE": ("Routine Specialist Evaluation", "bg-teal-600 text-white", "border-teal-500 bg-teal-50 text-teal-900"),
    }
    department = "emergency" if assessment.urgency == "CRITICAL" else assessment.recommendedDept
    department_name, doctor_id = departments[department]
    urgency_label, badge_color, alert_class = labels[assessment.urgency]
    red_flags = list(dict.fromkeys([*assessment.redFlags, *rule_based.redFlags]))

    return TriageResponse(
        triage_id=rule_based.triage_id,
        urgency=assessment.urgency,
        urgencyLabel=urgency_label,
        badgeColor=badge_color,
        alertClass=alert_class,
        recommendedDept=department,
        departmentName=department_name,
        recommendedDoctorId=doctor_id,
        summary=assessment.summary,
        possibleConditions=assessment.possibleConditions,
        firstAid=assessment.firstAid,
        redFlags=red_flags,
        suggestedQuestions=assessment.suggestedQuestions,
        timestamp=rule_based.timestamp,
        assistantMessage=assessment.assistantMessage,
        assessmentSource="gemini_rag",
        retrievedGuidelines=[
            f"{chunk['title']} — {chunk['source']}" for chunk in retrieved
        ],
    )
