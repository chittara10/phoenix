import json
import os
from typing import Dict, Any, List
from collections import defaultdict

DATA_PATH = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "data", "exams.json")

def calculate_high_leverage_topics() -> List[Dict[str, Any]]:
    with open(DATA_PATH, "r", encoding="utf-8") as f:
        exams = json.load(f)

    topic_appearances = defaultdict(list)
    topic_meta = {}

    for exam in exams:
        exam_id = exam["id"]
        exam_name = exam["short_name"]
        exam_cat = exam["category"]

        for subject in exam.get("subjects", []):
            for t in subject.get("topics", []):
                cid = t.get("canonical_id") or t.get("id")
                if cid not in topic_meta:
                    topic_meta[cid] = {
                        "name": t.get("name"),
                        "subject": subject.get("name"),
                        "estimated_hours": t.get("estimated_hours", 8),
                        "subtopics_sample": t.get("subtopics", [])[:4]
                    }
                
                if not any(e["id"] == exam_id for e in topic_appearances[cid]):
                    topic_appearances[cid].append({
                        "id": exam_id,
                        "name": exam_name,
                        "category": exam_cat
                    })

    roi_list = []
    total_exams = len(exams)

    for cid, exam_list in topic_appearances.items():
        meta = topic_meta[cid]
        exam_count = len(exam_list)
        categories = list({e["category"] for e in exam_list})
        
        coverage_pct = round((exam_count / total_exams) * 100, 1)
        est_hours = meta["estimated_hours"]
        roi_ratio = round(exam_count / (est_hours / 6.0), 2)

        roi_list.append({
            "canonical_id": cid,
            "topic_name": meta["name"],
            "subject": meta["subject"],
            "estimated_hours": est_hours,
            "supported_exams_count": exam_count,
            "coverage_percentage": coverage_pct,
            "roi_multiplier": roi_ratio,
            "distinct_categories": categories,
            "applicable_exams": exam_list,
            "subtopics": meta["subtopics_sample"],
            "takeaway": f"Preparing {meta['name']} unlocks syllabus weightage across {exam_count} major exams in {len(categories)} categories."
        })

    roi_list.sort(key=lambda x: (x["supported_exams_count"], x["roi_multiplier"]), reverse=True)
    return roi_list
