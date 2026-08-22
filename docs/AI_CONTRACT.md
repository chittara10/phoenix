# ExamBridge AI Contract & Schema

## System Constraints & Guardrails
1. The AI model must **never** fabricate exam dates, application deadlines, eligibility criteria, or official notification facts.
2. All explanations must be grounded strictly in structured evidence provided in the prompt payload.
3. The AI service outputs structured JSON adhering to the `AIRecommendationExplanation` schema.
4. If an LLM API key is unavailable or fails, the application automatically invokes the deterministic multi-factor explanation engine.

## Output Schema
```json
{
  "verdict": "string",
  "executive_summary": "string",
  "key_advantages": ["string"],
  "actionable_bridge_plan": "string",
  "roi_analysis": "string",
  "is_fallback": false
}
```
