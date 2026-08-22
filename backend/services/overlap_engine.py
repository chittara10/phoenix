import json
import os
from typing import Dict, Any, List, Optional

DATA_PATH = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "data", "exams.json")

def load_all_exams() -> List[Dict[str, Any]]:
    with open(DATA_PATH, "r", encoding="utf-8") as f:
        return json.load(f)

def get_exam_by_id(exam_id: str) -> Optional[Dict[str, Any]]:
    exams = load_all_exams()
    return next((e for e in exams if e["id"] == exam_id), None)

def extract_topics_map(exam: Dict[str, Any]) -> Dict[str, Dict[str, Any]]:
    topics = {}
    for subject in exam.get("subjects", []):
        sub_name = subject.get("name", "")
        for t in subject.get("topics", []):
            cid = t.get("canonical_id") or t.get("id")
            topics[cid] = {
                "topic_id": t.get("id"),
                "name": t.get("name"),
                "canonical_id": cid,
                "subject_id": subject.get("id"),
                "subject_name": sub_name,
                "estimated_hours": t.get("estimated_hours", 8),
                "subtopics": t.get("subtopics", [])
            }
    return topics

def compute_syllabus_overlap(current_exam_id: str, target_exam_id: str, user_topic_states: Optional[Dict[str, str]] = None) -> Dict[str, Any]:
    current_exam = get_exam_by_id(current_exam_id)
    target_exam = get_exam_by_id(target_exam_id)

    if not current_exam or not target_exam:
        return {"error": "Invalid exam ids"}

    user_topic_states = user_topic_states or {}

    curr_topics = extract_topics_map(current_exam)
    target_topics = extract_topics_map(target_exam)

    curr_canonical = set(curr_topics.keys())
    target_canonical = set(target_topics.keys())

    total_target_count = len(target_canonical) if target_canonical else 1

    strong_overlap_ids = target_canonical.intersection(curr_canonical)
    missing_ids = target_canonical.difference(curr_canonical)

    curr_subjects = {s["name"] for s in current_exam.get("subjects", [])}
    target_subjects = {s["name"] for s in target_exam.get("subjects", [])}
    common_subjects = list(curr_subjects.intersection(target_subjects))

    strong_overlap_list = []
    already_covered_list = []
    need_to_cover_list = []
    
    covered_hours = 0
    missing_hours = 0
    readiness_points = 0

    for cid, t_info in target_topics.items():
        is_in_current = cid in curr_canonical
        matching_curr_id = curr_topics[cid]["topic_id"] if is_in_current else t_info["topic_id"]
        status = user_topic_states.get(matching_curr_id) or user_topic_states.get(cid) or "NOT_STARTED"

        item = {
            "canonical_id": cid,
            "topic_id": t_info["topic_id"],
            "name": t_info["name"],
            "subject": t_info["subject_name"],
            "estimated_hours": t_info["estimated_hours"],
            "subtopics": t_info["subtopics"],
            "status": status,
            "is_in_current_syllabus": is_in_current
        }

        if is_in_current:
            strong_overlap_list.append(item)

        if status in ["CONFIDENT", "STUDIED"]:
            already_covered_list.append(item)
            covered_hours += t_info["estimated_hours"]
            if status == "CONFIDENT":
                readiness_points += 1.0
            else:
                readiness_points += 0.75
        else:
            need_to_cover_list.append(item)
            missing_hours += t_info["estimated_hours"]

    overlap_percentage = round((len(strong_overlap_ids) / total_target_count) * 100, 1)
    readiness_percentage = round((readiness_points / total_target_count) * 100, 1)

    return {
        "current_exam_id": current_exam_id,
        "current_exam_name": current_exam["name"],
        "target_exam_id": target_exam_id,
        "target_exam_name": target_exam["name"],
        "target_conducting_org": target_exam.get("conducting_organization", ""),
        "target_category": target_exam.get("category", ""),
        "total_target_topics": total_target_count,
        "overlapping_topic_count": len(strong_overlap_ids),
        "missing_topic_count": len(missing_ids),
        "overlap_percentage": overlap_percentage,
        "readiness_percentage": readiness_percentage,
        "common_subjects": common_subjects,
        "strong_overlap_topics": strong_overlap_list,
        "already_covered_topics": already_covered_list,
        "need_to_cover_topics": need_to_cover_list,
        "covered_hours": covered_hours,
        "estimated_additional_hours": missing_hours,
        "data_status": target_exam.get("data_status", "DEMO")
    }
