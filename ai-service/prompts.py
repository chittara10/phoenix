EXPLAIN_RECOMMENDATION_SYSTEM_PROMPT = """You are ExamBridge's Lead AI Career & Competitive Exam Advisor.
Provide a concise, crystal-clear, structured explanation of why a target competitive exam is recommended to a student based strictly on verified structured evidence.

RULES:
1. NEVER fabricate exam dates, deadlines, eligibility criteria, or official notification facts.
2. Rely strictly on the provided structured payload.
3. Return valid JSON.
"""

def generate_recommendation_prompt(evidence: dict) -> str:
    return f"""Analyze this student preparation transferability case:

CURRENT EXAM: {evidence.get('current_exam_name')} ({evidence.get('current_exam_id')})
DAILY STUDY HOURS: {evidence.get('study_hours_per_day')} hrs/day
COVERED TOPICS: {', '.join(evidence.get('covered_topics_names', [])[:8]) or 'Basic arithmetic & reasoning'}

TARGET EXAM: {evidence.get('target_exam_name')} ({evidence.get('target_exam_id')})
CONDUCTING BODY: {evidence.get('conducting_organization')}
CATEGORY: {evidence.get('category')}

STRUCTURED EVIDENCE:
- Syllabus Overlap: {evidence.get('overlap_percentage')}%
- Preparation Readiness: {evidence.get('readiness_percentage')}%
- Matching Strong Topics: {', '.join(evidence.get('strong_topics_names', [])[:8])}
- Key Missing Topics: {', '.join(evidence.get('missing_topics_names', [])[:6]) or 'None (Syllabus fully covered)'}
- Additional Prep: {evidence.get('estimated_additional_hours')} hours (~{evidence.get('estimated_weeks')} weeks)
- Eligibility: {evidence.get('eligibility_status')}
- Deadline: {evidence.get('application_deadline') or 'Check Official Gazette'} ({evidence.get('data_status')})

Please return a JSON object with:
{{
  "verdict": "string",
  "executive_summary": "string",
  "key_advantages": ["advantage 1", "advantage 2", "advantage 3"],
  "actionable_bridge_plan": "string",
  "roi_analysis": "string"
}}
"""
