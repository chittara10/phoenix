from datetime import datetime
from fastapi import APIRouter, HTTPException, Header
from ..database import get_db_connection
from ..schemas import ProfileRequest, ProfileResponse
from ..services.eligibility_service import calculate_age_from_dob
from ..services.overlap_engine import get_exam_by_id

router = APIRouter(prefix="/api/profile", tags=["Profile"])

def extract_user_id(authorization: str = None) -> str:
    if authorization and "Bearer " in authorization:
        token = authorization.split("Bearer ")[-1].strip()
        if token.startswith("exambridge-token-"):
            return token.replace("exambridge-token-", "")
    
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT id FROM users LIMIT 1")
    row = cursor.fetchone()
    conn.close()
    return row["id"] if row else "default-user-id"

@router.get("", response_model=ProfileResponse)
def get_profile(authorization: str = Header(None)):
    user_id = extract_user_id(authorization)
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM profiles WHERE user_id = ?", (user_id,))
    row = cursor.fetchone()
    conn.close()

    if not row:
        now = datetime.utcnow().isoformat()
        return ProfileResponse(
            user_id=user_id,
            full_name="Aspirant",
            dob="2002-05-15",
            age=24,
            state="Delhi",
            city="New Delhi",
            tenth_year=2018,
            tenth_percent=88.0,
            twelfth_year=2020,
            twelfth_stream="Science",
            twelfth_percent=85.0,
            degree="Bachelor of Technology",
            degree_stream="Computer Science",
            degree_year=2024,
            degree_cgpa=78.0,
            current_exam_id="ssc-cgl",
            current_exam_name="SSC Combined Graduate Level Examination",
            prep_start_date="2026-01-01",
            study_hours_per_day=5.0,
            updated_at=now
        )

    p = dict(row)
    exam = get_exam_by_id(p.get("current_exam_id", "ssc-cgl"))
    p["current_exam_name"] = exam["name"] if exam else p.get("current_exam_id")
    return ProfileResponse(**p)

@router.post("", response_model=ProfileResponse)
def save_profile(req: ProfileRequest, authorization: str = Header(None)):
    user_id = extract_user_id(authorization)
    age = calculate_age_from_dob(req.dob)
    now = datetime.utcnow().isoformat()

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        """
        INSERT INTO profiles (
            user_id, full_name, dob, age, state, city,
            tenth_year, tenth_percent, twelfth_year, twelfth_stream, twelfth_percent,
            degree, degree_stream, degree_year, degree_cgpa,
            current_exam_id, prep_start_date, study_hours_per_day, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(user_id) DO UPDATE SET
            full_name=excluded.full_name,
            dob=excluded.dob,
            age=excluded.age,
            state=excluded.state,
            city=excluded.city,
            tenth_year=excluded.tenth_year,
            tenth_percent=excluded.tenth_percent,
            twelfth_year=excluded.twelfth_year,
            twelfth_stream=excluded.twelfth_stream,
            twelfth_percent=excluded.twelfth_percent,
            degree=excluded.degree,
            degree_stream=excluded.degree_stream,
            degree_year=excluded.degree_year,
            degree_cgpa=excluded.degree_cgpa,
            current_exam_id=excluded.current_exam_id,
            prep_start_date=excluded.prep_start_date,
            study_hours_per_day=excluded.study_hours_per_day,
            updated_at=excluded.updated_at
        """,
        (
            user_id, req.full_name, req.dob, age, req.state, req.city,
            req.tenth_year, req.tenth_percent, req.twelfth_year, req.twelfth_stream, req.twelfth_percent,
            req.degree, req.degree_stream, req.degree_year, req.degree_cgpa,
            req.current_exam_id, req.prep_start_date, req.study_hours_per_day, now
        )
    )
    conn.commit()
    conn.close()

    exam = get_exam_by_id(req.current_exam_id)
    return ProfileResponse(
        user_id=user_id,
        full_name=req.full_name,
        dob=req.dob,
        age=age,
        state=req.state,
        city=req.city,
        tenth_year=req.tenth_year,
        tenth_percent=req.tenth_percent,
        twelfth_year=req.twelfth_year,
        twelfth_stream=req.twelfth_stream,
        twelfth_percent=req.twelfth_percent,
        degree=req.degree,
        degree_stream=req.degree_stream,
        degree_year=req.degree_year,
        degree_cgpa=req.degree_cgpa,
        current_exam_id=req.current_exam_id,
        current_exam_name=exam["name"] if exam else req.current_exam_id,
        prep_start_date=req.prep_start_date,
        study_hours_per_day=req.study_hours_per_day,
        updated_at=now
    )