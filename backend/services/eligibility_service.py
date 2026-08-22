import json
import os
from datetime import datetime
from typing import Dict, Any, Optional

DATA_PATH = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "data", "exams.json")

def load_exams():
    with open(DATA_PATH, "r", encoding="utf-8") as f:
        return json.load(f)

def calculate_age_from_dob(dob_str: str) -> int:
    try:
        dob = datetime.strptime(dob_str, "%Y-%m-%d")
        today = datetime.today()
        return today.year - dob.year - ((today.month, today.day) < (dob.month, dob.day))
    except Exception:
        return 22

def check_eligibility(exam_id: str, profile_data: Dict[str, Any]) -> Dict[str, Any]:
    exams = load_exams()
    exam = next((e for e in exams if e["id"] == exam_id), None)
    if not exam:
        return {
            "eligible": False,
            "status": "UNKNOWN",
            "reasons": ["Exam not found."],
            "data_status": "DEMO"
        }

    elig = exam.get("eligibility", {})
    min_age = elig.get("min_age", 18)
    max_age = elig.get("max_age", 35)
    min_edu = elig.get("min_education", "Graduate")
    min_pct = elig.get("min_percentage", 0)
    allowed_streams = elig.get("allowed_streams", ["all"])
    special_conditions = elig.get("special_conditions", "")

    user_dob = profile_data.get("dob")
    user_age = profile_data.get("age") or (calculate_age_from_dob(user_dob) if user_dob else 22)
    user_degree = profile_data.get("degree")
    user_stream = profile_data.get("degree_stream") or "General"
    user_cgpa = profile_data.get("degree_cgpa", 70.0)

    reasons = []
    failed_checks = []

    if user_age < min_age:
        failed_checks.append(f"Age {user_age} is below minimum age requirement of {min_age} years.")
    elif user_age > max_age:
        failed_checks.append(f"Age {user_age} exceeds maximum age limit of {max_age} years.")
    else:
        reasons.append(f"Age check passed: {user_age} years falls within {min_age}-{max_age} years window.")

    edu_rank = {"10th": 1, "12th": 2, "Graduate": 3, "Post Graduate": 4}
    user_edu_level = "Graduate" if user_degree else ("12th" if profile_data.get("twelfth_year") else "10th")
    
    if edu_rank.get(user_edu_level, 3) < edu_rank.get(min_edu, 3):
        failed_checks.append(f"Education requirement not met: Requires {min_edu}, user profile indicates {user_edu_level}.")
    else:
        reasons.append(f"Qualification verified: Requires {min_edu}, user holds {user_edu_level}.")

    if min_pct > 0:
        if (user_cgpa or 0) < min_pct:
            failed_checks.append(f"Requires minimum {min_pct}% in graduation; profile lists {user_cgpa}%.")
        else:
            reasons.append(f"Percentage criteria passed: {user_cgpa}% >= required {min_pct}%.")

    if "all" not in allowed_streams:
        if not any(s.lower() in user_stream.lower() for s in allowed_streams):
            failed_checks.append(f"Requires stream in {', '.join(allowed_streams)}; profile lists '{user_stream}'.")
        else:
            reasons.append(f"Discipline match: '{user_stream}' aligns with stream requirements.")

    is_eligible = len(failed_checks) == 0

    return {
        "eligible": is_eligible,
        "status": "Appears Eligible" if is_eligible else "Does Not Appear Eligible",
        "user_age": user_age,
        "required_age_range": f"{min_age} - {max_age} years",
        "required_education": min_edu,
        "user_education": user_edu_level,
        "reasons": reasons if is_eligible else failed_checks,
        "special_conditions": special_conditions,
        "data_status": exam.get("data_status", "DEMO")
    }
