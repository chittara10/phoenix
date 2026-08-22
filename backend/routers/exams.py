from typing import Optional, List
from fastapi import APIRouter, HTTPException, Query
from ..services.overlap_engine import load_all_exams, get_exam_by_id

router = APIRouter(prefix="/api/exams", tags=["Exams"])

@router.get("")
def list_exams(
    category: Optional[str] = None,
    education_level: Optional[str] = None,
    search: Optional[str] = None
):
    exams = load_all_exams()
    results = []
    
    for e in exams:
        if category and category != "All" and e.get("category") != category:
            continue
        if education_level and education_level != "All" and e.get("education_level") != education_level:
            continue
        if search:
            s = search.lower()
            if s not in e["name"].lower() and s not in e["short_name"].lower() and s not in e.get("conducting_organization", "").lower():
                continue
        
        subject_names = [s["name"] for s in e.get("subjects", [])]
        total_topics = sum(len(s.get("topics", [])) for s in e.get("subjects", []))
        total_hours = sum(sum(t.get("estimated_hours", 8) for t in s.get("topics", [])) for s in e.get("subjects", []))

        results.append({
            "id": e["id"],
            "name": e["name"],
            "short_name": e["short_name"],
            "conducting_organization": e["conducting_organization"],
            "category": e["category"],
            "education_level": e["education_level"],
            "subjects_count": len(e.get("subjects", [])),
            "subjects_list": subject_names,
            "total_topics": total_topics,
            "estimated_prep_hours": total_hours,
            "application_deadline": e.get("application_deadline"),
            "exam_date": e.get("exam_date"),
            "age_requirements": e.get("age_requirements"),
            "data_status": e.get("data_status", "DEMO")
        })

    return results

@router.get("/categories")
def get_categories():
    exams = load_all_exams()
    cats = sorted(list({e["category"] for e in exams}))
    return ["All"] + cats

@router.get("/{exam_id}")
def get_exam_detail(exam_id: str):
    exam = get_exam_by_id(exam_id)
    if not exam:
        raise HTTPException(status_code=404, detail="Exam not found")
    return exam

@router.get("/{exam_id}/syllabus")
def get_exam_syllabus(exam_id: str):
    exam = get_exam_by_id(exam_id)
    if not exam:
        raise HTTPException(status_code=404, detail="Exam not found")
    return {
        "exam_id": exam["id"],
        "exam_name": exam["name"],
        "short_name": exam["short_name"],
        "subjects": exam.get("subjects", []),
        "data_status": exam.get("data_status", "DEMO")
    }
