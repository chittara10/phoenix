import json
import os
from typing import Dict, Any, List
from .overlap_engine import load_all_exams, compute_syllabus_overlap
from .eligibility_service import check_eligibility

def get_recommendations_for_user(
    current_exam_id: str,
    user_profile: Dict[str, Any],
    user_topic_states: Dict[str, str],
    category_filter: str = None
) -> List[Dict[str, Any]]:
    all_exams = load_all_exams()
    daily_hours = user_profile.get("study_hours_per_day", 4.0) or 4.0

    recommendations = []

    for exam in all_exams:
        target_id = exam["id"]
        if target_id == current_exam_id:
            continue

        if category_filter and category_filter != "All" and exam.get("category") != category_filter:
            continue

        overlap_data = compute_syllabus_overlap(current_exam_id, target_id, user_topic_states)
        overlap_pct = overlap_data["overlap_percentage"]
        readiness_pct = overlap_data["readiness_percentage"]
        missing_hours = overlap_data["estimated_additional_hours"]
        
        elig_res = check_eligibility(target_id, user_profile)
        is_eligible = elig_res["eligible"]

        base_score = (0.45 * overlap_pct) + (0.35 * readiness_pct)
        elig_adjustment = 20.0 if is_eligible else -25.0
        effort_penalty = min(missing_hours * 0.08, 20.0)
        
        raw_score = base_score + elig_adjustment - effort_penalty
        rec_score = max(5.0, min(99.0, round(raw_score, 1)))

        if rec_score >= 80 and is_eligible:
            match_tier = "Very High Match"
            tier_color = "emerald"
        elif rec_score >= 60 and is_eligible:
            match_tier = "High Match"
            tier_color = "blue"
        elif rec_score >= 40:
            match_tier = "Moderate Match"
            tier_color = "amber"
        else:
            match_tier = "Reach Exam"
            tier_color = "purple"

        weeks_to_bridge = round(missing_hours / (daily_hours * 6), 1) if daily_hours > 0 else 4.0

        recommendations.append({
            "exam_id": target_id,
            "name": exam["name"],
            "short_name": exam["short_name"],
            "conducting_organization": exam["conducting_organization"],
            "category": exam["category"],
            "education_level": exam["education_level"],
            "recommendation_score": rec_score,
            "match_tier": match_tier,
            "tier_color": tier_color,
            "overlap_percentage": overlap_pct,
            "readiness_percentage": readiness_pct,
            "missing_topics_count": overlap_data["missing_topic_count"],
            "estimated_additional_hours": missing_hours,
            "estimated_weeks_to_bridge": weeks_to_bridge,
            "eligibility": elig_res,
            "application_deadline": exam.get("application_deadline"),
            "exam_date": exam.get("exam_date"),
            "data_status": exam.get("data_status", "DEMO"),
            "score_breakdown": {
                "syllabus_overlap_component": round(0.45 * overlap_pct, 1),
                "readiness_component": round(0.35 * readiness_pct, 1),
                "eligibility_factor": elig_adjustment,
                "effort_penalty": round(effort_penalty, 1)
            }
        })

    recommendations.sort(key=lambda x: x["recommendation_score"], reverse=True)
    return recommendations
