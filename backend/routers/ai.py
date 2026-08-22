import sys
import os
sys.path.append(os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "ai-service"))

from fastapi import APIRouter, Header, HTTPException
from ..database import get_db_connection
from ..schemas import AIExplainRequest, AICompareRequest
from ..services.overlap_engine import compute_syllabus_overlap, get_exam_by_id
from ..services.eligibility_service import check_eligibility
from .profile import extract_user_id
import llm_service

router = APIRouter(prefix="/api/ai", tags=["AI Intelligence"])

@router.post("/explain")
def explain_recommendation(req: AIExplainRequest, authorization: str = Header(None)):
    user_id = extract_user_id(authorization)
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM profiles WHERE user_id = ?", (user_id,))
    prof_row = cursor.fetchone()

    user_profile = dict(prof_row) if prof_row else {"age": 24, "degree": "Graduate", "study_hours_per_day": 5.0}
    current_exam_id = user_profile.get("current_exam_id", "ssc-cgl")

    cursor.execute("SELECT topic_id, status FROM topic_progress WHERE user_id = ?", (user_id,))
    t_rows = cursor.fetchall()
    conn.close()

    topic_states = {r["topic_id"]: r["status"] for r in t_rows}

    overlap = compute_syllabus_overlap(current_exam_id, req.target_exam_id, topic_states)
    if "error" in overlap:
        raise HTTPException(status_code=400, detail=overlap["error"])

    elig = check_eligibility(req.target_exam_id, user_profile)
    target_exam = get_exam_by_id(req.target_exam_id)
    daily_hours = user_profile.get("study_hours_per_day", 4.0) or 4.0
    missing_hours = overlap["estimated_additional_hours"]
    weeks = round(missing_hours / (daily_hours * 6), 1) if daily_hours > 0 else 4.0

    evidence = {
        "current_exam_id": current_exam_id,
        "current_exam_name": overlap["current_exam_name"],
        "target_exam_id": req.target_exam_id,
        "target_exam_name": overlap["target_exam_name"],
        "conducting_organization": overlap["target_conducting_org"],
        "category": overlap["target_category"],
        "education_level": target_exam.get("education_level", "Graduate"),
        "study_hours_per_day": daily_hours,
        "overlap_percentage": overlap["overlap_percentage"],
        "readiness_percentage": overlap["readiness_percentage"],
        "strong_topics_names": [t["name"] for t in overlap["strong_overlap_topics"][:8]],
        "covered_topics_names": [t["name"] for t in overlap["already_covered_topics"][:8]],
        "missing_topics_names": [t["name"] for t in overlap["need_to_cover_topics"][:6]],
        "estimated_additional_hours": missing_hours,
        "estimated_weeks": weeks,
        "eligibility_status": elig["status"],
        "eligibility_note": elig["reasons"][0] if elig["reasons"] else "",
        "application_deadline": target_exam.get("application_deadline"),
        "data_status": target_exam.get("data_status", "DEMO")
    }

    result = llm_service.explain_recommendation_with_ai(evidence)
    return {
        "target_exam_id": req.target_exam_id,
        "target_exam_name": overlap["target_exam_name"],
        "evidence_summary": evidence,
        "ai_explanation": result
    }

@router.post("/compare")
def compare_exams_ai(req: AICompareRequest):
    exam1 = get_exam_by_id(req.exam_id_1)
    exam2 = get_exam_by_id(req.exam_id_2)

    if not exam1 or not exam2:
        raise HTTPException(status_code=404, detail="One or both exams not found")

    overlap = compute_syllabus_overlap(req.exam_id_1, req.exam_id_2)
    return {
        "exam_1": {"id": exam1["id"], "name": exam1["name"], "category": exam1["category"]},
        "exam_2": {"id": exam2["id"], "name": exam2["name"], "category": exam2["category"]},
        "overlap_analysis": overlap,
        "strategic_takeaway": f"Transitioning from {exam1['short_name']} to {exam2['short_name']} transfers {overlap['overlap_percentage']}% of the target syllabus."
    }
