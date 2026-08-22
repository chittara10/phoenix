from datetime import datetime
from typing import Optional
from fastapi import APIRouter, Header, Query
from ..database import get_db_connection
from ..schemas import TopicBatchUpdateRequest
from ..services.overlap_engine import get_exam_by_id
from .profile import extract_user_id

router = APIRouter(prefix="/api/preparation", tags=["Preparation"])

@router.get("")
def get_user_preparation(exam_id: Optional[str] = None, authorization: str = Header(None)):
    user_id = extract_user_id(authorization)
    conn = get_db_connection()
    cursor = conn.cursor()

    if not exam_id:
        cursor.execute("SELECT current_exam_id FROM profiles WHERE user_id = ?", (user_id,))
        prof = cursor.fetchone()
        exam_id = prof["current_exam_id"] if prof else "ssc-cgl"

    exam = get_exam_by_id(exam_id)
    if not exam:
        conn.close()
        return {"error": "Exam not found"}

    cursor.execute(
        "SELECT topic_id, status, confidence, updated_at FROM topic_progress WHERE user_id = ? AND exam_id = ?",
        (user_id, exam_id)
    )
    rows = cursor.fetchall()
    conn.close()

    topic_states = {r["topic_id"]: dict(r) for r in rows}

    total_topics = 0
    studied_count = 0
    confident_count = 0
    total_estimated_hours = 0
    completed_hours = 0

    subjects_summary = []

    for subj in exam.get("subjects", []):
        sub_topics_total = len(subj.get("topics", []))
        sub_studied = 0
        sub_confident = 0
        enriched_topics = []

        for t in subj.get("topics", []):
            total_topics += 1
            tid = t["id"]
            t_hours = t.get("estimated_hours", 8)
            total_estimated_hours += t_hours

            saved_state = topic_states.get(tid, {})
            status = saved_state.get("status", "NOT_STARTED")
            confidence = saved_state.get("confidence", 0)

            if status == "CONFIDENT":
                confident_count += 1
                sub_confident += 1
                completed_hours += t_hours
            elif status == "STUDIED":
                studied_count += 1
                sub_studied += 1
                completed_hours += (t_hours * 0.75)

            enriched_topics.append({
                **t,
                "status": status,
                "confidence": confidence,
                "updated_at": saved_state.get("updated_at")
            })

        sub_progress = round(((sub_confident + 0.75 * sub_studied) / sub_topics_total * 100), 1) if sub_topics_total else 0
        subjects_summary.append({
            "id": subj["id"],
            "name": subj["name"],
            "weightage": subj.get("weightage", ""),
            "total_topics": sub_topics_total,
            "studied_count": sub_studied,
            "confident_count": sub_confident,
            "progress_percentage": sub_progress,
            "topics": enriched_topics
        })

    overall_points = confident_count + (0.75 * studied_count)
    overall_progress = round((overall_points / total_topics * 100), 1) if total_topics else 0

    return {
        "user_id": user_id,
        "exam_id": exam["id"],
        "exam_name": exam["name"],
        "short_name": exam["short_name"],
        "total_topics": total_topics,
        "studied_topics": studied_count,
        "confident_topics": confident_count,
        "not_started_topics": total_topics - (studied_count + confident_count),
        "overall_progress_percentage": overall_progress,
        "completed_hours": round(completed_hours, 1),
        "total_estimated_hours": total_estimated_hours,
        "subjects": subjects_summary
    }

@router.post("/topics")
def update_topics_progress(req: TopicBatchUpdateRequest, authorization: str = Header(None)):
    user_id = extract_user_id(authorization)
    conn = get_db_connection()
    cursor = conn.cursor()
    now = datetime.utcnow().isoformat()

    for item in req.topics:
        conf = 2 if item.status == "CONFIDENT" else (1 if item.status == "STUDIED" else 0)
        cursor.execute(
            """
            INSERT INTO topic_progress (user_id, topic_id, exam_id, status, confidence, updated_at)
            VALUES (?, ?, ?, ?, ?, ?)
            ON CONFLICT(user_id, topic_id, exam_id) DO UPDATE SET
                status=excluded.status,
                confidence=excluded.confidence,
                updated_at=excluded.updated_at
            """,
            (user_id, item.topic_id, req.exam_id, item.status, conf, now)
        )

    conn.commit()
    conn.close()
    return {"status": "success", "updated_count": len(req.topics)}
