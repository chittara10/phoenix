from fastapi import APIRouter
from ..services.overlap_engine import load_all_exams

router = APIRouter(prefix="/api/deadlines", tags=["Deadlines & Calendar"])

@router.get("")
def get_deadlines_and_calendar():
    exams = load_all_exams()
    deadlines = []
    
    for e in exams:
        deadlines.append({
            "exam_id": e["id"],
            "name": e["name"],
            "short_name": e["short_name"],
            "category": e["category"],
            "conducting_organization": e["conducting_organization"],
            "application_deadline": e.get("application_deadline"),
            "exam_date": e.get("exam_date"),
            "official_source": e.get("official_source"),
            "data_status": e.get("data_status", "DEMO")
        })

    deadlines.sort(key=lambda x: x["application_deadline"] or "9999-12-31")

    return {
        "total": len(deadlines),
        "items": deadlines,
        "disclaimer": "Demo dates are explicitly marked DEMO. Real official notifications should always be verified on the official portals."
    }
