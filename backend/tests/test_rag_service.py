import unittest
from unittest.mock import patch

from schemas.triage_schema import TriageRequest
from services.ai_service import perform_ai_triage
from services.rag_service import GroundedTriage, perform_rag_triage, retrieve_guidelines


def _generated_assessment(urgency="ROUTINE"):
    return GroundedTriage(
        urgency=urgency,
        recommendedDept="internal_medicine",
        summary="A clinician can assess these symptoms.",
        possibleConditions=[],
        firstAid=["Rest and drink fluids if you can."],
        redFlags=["Seek care if symptoms worsen."],
        suggestedQuestions=["How long have you had these symptoms?"],
        assistantMessage="This is preliminary guidance, not a diagnosis.",
    )


class RagServiceTests(unittest.TestCase):
    def test_fever_query_retrieves_attributed_guidance(self):
        retrieved = retrieve_guidelines("I have a fever")

        self.assertTrue(retrieved)
        self.assertTrue(any("fever" in item["title"].lower() for item in retrieved))
        self.assertTrue(all(item.get("source") for item in retrieved))

    def test_unmatched_query_uses_general_safety_context(self):
        retrieved = retrieve_guidelines("I feel unusual")

        self.assertEqual(retrieved[0]["id"], "general-symptom-safety")

    @patch("services.rag_service.genai.Client")
    def test_uses_gemini_with_retrieved_guidelines(self, client_factory):
        client = client_factory.return_value.__enter__.return_value
        client.models.generate_content.return_value.parsed = _generated_assessment()
        request = TriageRequest(symptoms="I have a fever")

        with patch("services.rag_service.settings.GEMINI_API_KEY", "test-key"):
            result = perform_rag_triage(request, perform_ai_triage(request))

        self.assertEqual(result.assessmentSource, "gemini_rag")
        self.assertTrue(result.retrievedGuidelines)
        self.assertIn("fever", client.models.generate_content.call_args.kwargs["contents"].lower())

    @patch("services.rag_service.genai.Client")
    def test_missing_key_uses_explicit_rule_based_fallback(self, client_factory):
        request = TriageRequest(symptoms="I have a fever")

        with patch("services.rag_service.settings.GEMINI_API_KEY", ""):
            result = perform_rag_triage(request, perform_ai_triage(request))

        self.assertEqual(result.assessmentSource, "rule_based_fallback")
        self.assertTrue(result.assistantMessage)
        client_factory.assert_not_called()

    @patch("services.rag_service.genai.Client")
    def test_model_cannot_lower_deterministic_urgency(self, client_factory):
        client = client_factory.return_value.__enter__.return_value
        client.models.generate_content.return_value.parsed = _generated_assessment("ROUTINE")
        request = TriageRequest(symptoms="I have the worst headache of my life")

        with patch("services.rag_service.settings.GEMINI_API_KEY", "test-key"):
            result = perform_rag_triage(request, perform_ai_triage(request))

        self.assertEqual(result.urgency, "URGENT")
        self.assertEqual(result.assessmentSource, "rule_based_safety")

    @patch("services.rag_service.genai.Client")
    def test_emergency_signs_bypass_gemini(self, client_factory):
        request = TriageRequest(symptoms="I have a fever and stiff neck")

        with patch("services.rag_service.settings.GEMINI_API_KEY", "test-key"):
            result = perform_rag_triage(request, perform_ai_triage(request))

        self.assertEqual(result.urgency, "CRITICAL")
        self.assertEqual(result.assessmentSource, "rule_based_safety")
        self.assertFalse(any("aspirin" in step.lower() for step in result.firstAid))
        client_factory.assert_not_called()


if __name__ == "__main__":
    unittest.main()
