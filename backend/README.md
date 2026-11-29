# Backend triage, LLM, and RAG

## Database

The default SQLite database is `backend/hospital.db`. Relative SQLite URLs in
`DATABASE_URL` are resolved from the backend folder, so starting the server from
the project root or from `backend/` uses the same database file. Set
`DATABASE_URL` to an absolute SQLite path or a database server URL to override it.

The `POST /api/triage/analyze` endpoint first runs the deterministic emergency rules in
`services/ai_service.py`. Non-critical requests are matched against the local
`knowledge_base/clinical_guidelines.json` corpus, and the most relevant passages are
sent with the symptom report to the configured Gemini model. The response includes
`assessmentSource` and `retrievedGuidelines` so the UI can show whether the result
came from Gemini + RAG, deterministic emergency rules, or the fallback.

The current retriever ranks guideline chunks by normalized keyword overlap; it does
not require a hosted vector database or embedding service. Add reviewed, attributed
guidance to `clinical_guidance` when expanding the corpus.

## Configure Gemini

Set `GEMINI_API_KEY` in the backend environment (or in an untracked local
`backend/.env` file) and optionally set `AI_MODEL`. The default model is
`gemini-2.5-flash`. Never commit the API key. Render declares `GEMINI_API_KEY` as an
unsynchronized secret; set its value in the Render service's Environment settings.

Without a key, or if Gemini returns an API/validation error, the endpoint logs the
reason and returns the deterministic assessment. Critical findings bypass Gemini.
An LLM assessment is not a diagnosis, and the deterministic urgency level cannot
be reduced by the model.
