from typing import Optional
from fastapi import APIRouter, Header, Query, HTTPException
from ..database import get_db_connection
from ..services.overlap_engine import compute_syllabus_overlap
from .profile import extract_user_id

router = APIRouter(prefix="/api/exams", tags=["Comparison"])

@router.get("/{target_exam_id}/comparison")
def compare_exam_syllabus(target_exam_id: str, current_exam_id: Optional[str] = None, authorization: str = Header(None)):
    user_id = extract_user_id(authorization)
    conn = get_db_connection()
    cursor = conn.cursor()

    if not current_exam_id:
        cursor.execute("SELECT current_exam_id FROM profiles WHERE user_id = ?", (user_id,))
        prof = cursor.fetchone()
        current_exam_id = prof["current_exam_id"] if prof else "ssc-cgl"

    cursor.execute(
        "SELECT topic_id, status FROM topic_progress WHERE user_id = ?",
        (user_id,)
    )
    t_rows = cursor.fetchall()
    conn.close()

    topic_states = {r["topic_id"]: r["status"] for r in t_rows}

    result = compute_syllabus_overlap(
        current_exam_id=current_exam_id,
        target_exam_id=target_exam_id,
        user_topic_states=topic_states
    )

    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])

    return result
