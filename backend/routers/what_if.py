from fastapi import APIRouter, Header
from ..database import get_db_connection
from ..schemas import WhatIfRequest
from ..services.recommendation_engine import get_recommendations_for_user
from .profile import extract_user_id

router = APIRouter(prefix="/api/what-if", tags=["What-If Simulator"])

@router.post("")
def simulate_what_if(req: WhatIfRequest, authorization: str = Header(None)):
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

    base_topic_states = {r["topic_id"]: r["status"] for r in t_rows}
    
    baseline_recs = get_recommendations_for_user(current_exam_id, user_profile, base_topic_states)
    baseline_map = {r["exam_id"]: r for r in baseline_recs}

    simulated_topic_states = dict(base_topic_states)
    for tid in req.target_topic_ids:
        simulated_topic_states[tid] = "CONFIDENT"

    simulated_recs = get_recommendations_for_user(current_exam_id, user_profile, simulated_topic_states)

    improvements = []
    for s_rec in simulated_recs:
        eid = s_rec["exam_id"]
        b_rec = baseline_map.get(eid, {})
        base_score = b_rec.get("recommendation_score", 0)
        sim_score = s_rec.get("recommendation_score", 0)
        base_readiness = b_rec.get("readiness_percentage", 0)
        sim_readiness = s_rec.get("readiness_percentage", 0)

        diff_score = round(sim_score - base_score, 1)
        diff_readiness = round(sim_readiness - base_readiness, 1)

        improvements.append({
            "exam_id": eid,
            "short_name": s_rec["short_name"],
            "name": s_rec["name"],
            "category": s_rec["category"],
            "baseline_readiness": base_readiness,
            "simulated_readiness": sim_readiness,
            "readiness_increase": diff_readiness,
            "baseline_score": base_score,
            "simulated_score": sim_score,
            "score_increase": diff_score,
            "new_match_tier": s_rec["match_tier"],
            "unlocked": diff_readiness >= 10.0 or (base_score < 60 and sim_score >= 60)
        })

    improvements.sort(key=lambda x: x["score_increase"], reverse=True)

    return {
        "simulated_topics_count": len(req.target_topic_ids),
        "additional_study_hours": req.additional_study_hours,
        "unlocked_or_boosted_exams": [i for i in improvements if i["unlocked"]],
        "all_exam_impacts": improvements,
        "estimate_disclaimer": "This is an algorithmic simulation based on syllabus weightage and topic overlap. Actual performance requires consistent practice."
    }
