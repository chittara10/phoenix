from typing import Optional
from fastapi import APIRouter, Header, Query
from ..database import get_db_connection
from ..services.recommendation_engine import get_recommendations_for_user
from .profile import extract_user_id

router = APIRouter(prefix="/api/recommendations", tags=["Recommendations"])

@router.get("")
def list_recommendations(category: Optional[str] = None, authorization: str = Header(None)):
    user_id = extract_user_id(authorization)
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM profiles WHERE user_id = ?", (user_id,))
    prof_row = cursor.fetchone()
    
    if prof_row:
        user_profile = dict(prof_row)
        current_exam_id = user_profile.get("current_exam_id", "ssc-cgl")
    else:
        user_profile = {"age": 24, "degree": "Bachelor of Technology", "study_hours_per_day": 5.0}
        current_exam_id = "ssc-cgl"

    cursor.execute(
        "SELECT topic_id, status FROM topic_progress WHERE user_id = ?",
        (user_id,)
    )
    t_rows = cursor.fetchall()
    conn.close()

    topic_states = {r["topic_id"]: r["status"] for r in t_rows}

    results = get_recommendations_for_user(
        current_exam_id=current_exam_id,
        user_profile=user_profile,
        user_topic_states=topic_states,
        category_filter=category
    )

    return {
        "current_exam_id": current_exam_id,
        "total_recommendations": len(results),
        "category_filter": category or "All",
        "recommendations": results
    }
