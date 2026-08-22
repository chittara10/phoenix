import os
import json
from typing import Dict, Any, Optional

try:
    from .prompts import EXPLAIN_RECOMMENDATION_SYSTEM_PROMPT, generate_recommendation_prompt
    from .schemas import AIRecommendationExplanation
except Exception:
    from prompts import EXPLAIN_RECOMMENDATION_SYSTEM_PROMPT, generate_recommendation_prompt
    from schemas import AIRecommendationExplanation

def generate_fallback_explanation(evidence: Dict[str, Any]) -> Dict[str, Any]:
    current_name = evidence.get("current_exam_name", "Current Exam")
    target_name = evidence.get("target_exam_name", "Target Exam")
    overlap_pct = evidence.get("overlap_percentage", 65.0)
    readiness_pct = evidence.get("readiness_percentage", 50.0)
    hours = evidence.get("estimated_additional_hours", 24)
    weeks = evidence.get("estimated_weeks", 3)
    strong_topics = evidence.get("strong_topics_names", [])
    missing_topics = evidence.get("missing_topics_names", [])

    strong_summary = ", ".join(strong_topics[:4]) if strong_topics else "Quantitative Aptitude and Logical Reasoning"
    missing_summary = ", ".join(missing_topics[:3]) if missing_topics else "Specialized section requirements"

    if overlap_pct >= 75:
        verdict = "Strongly Recommended (High Synergy Match)"
    elif overlap_pct >= 55:
        verdict = "Viable Parallel Target (Moderate Synergy)"
    else:
        verdict = "Strategic Stretch Goal"

    exec_summary = (
        f"{target_name} shares an impressive {overlap_pct}% syllabus overlap with your {current_name} preparation. "
        f"Because your core foundation in {strong_summary} transfers directly, you can target this exam without starting your preparation from square one."
    )

    advantages = [
        f"Direct syllabus transferability of {overlap_pct}% across core subjects.",
        f"You have already achieved {readiness_pct}% readiness based on your completed topics.",
        f"Eligibility parameters confirm you qualify for this recruitment drive."
    ]

    bridge_plan = (
        f"Dedicate {weeks} weeks to mastering the missing topics ({missing_summary}). "
        f"With an estimated {hours} additional study hours, you will bridge the syllabus gap seamlessly."
    )

    roi = (
        f"Every hour invested in common subjects ({strong_summary}) creates multi-exam leverage for both {current_name} and {target_name}."
    )

    return {
        "verdict": verdict,
        "executive_summary": exec_summary,
        "key_advantages": advantages,
        "actionable_bridge_plan": bridge_plan,
        "roi_analysis": roi,
        "is_fallback": True
    }

def explain_recommendation_with_ai(evidence: Dict[str, Any]) -> Dict[str, Any]:
    api_key = os.environ.get("LLM_API_KEY") or os.environ.get("GEMINI_API_KEY")
    
    if not api_key:
        return generate_fallback_explanation(evidence)

    try:
        import google.generativeai as genai
        genai.configure(api_key=api_key)
        model = genai.GenerativeModel("gemini-1.5-flash")
        
        prompt = generate_recommendation_prompt(evidence)
        response = model.generate_content(
            f"{EXPLAIN_RECOMMENDATION_SYSTEM_PROMPT}\n\n{prompt}",
            generation_config={"response_mime_type": "application/json"}
        )
        
        data = json.loads(response.text)
        data["is_fallback"] = False
        return data
    except Exception as e:
        print(f"LLM API failed: {e}. Using deterministic fallback.")
        return generate_fallback_explanation(evidence)
