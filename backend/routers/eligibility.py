from fastapi import APIRouter, Header
from ..database import get_db_connection
from ..schemas import EligibilityCheckRequest
from ..services.eligibility_service import check_eligibility
from .profile import extract_user_id

router = APIRouter(prefix="/api/eligibility", tags=["Eligibility"])

@router.post("")
def check_exam_eligibility(req: EligibilityCheckRequest, authorization: str = Header(None)):
    user_id = extract_user_id(authorization)
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM profiles WHERE user_id = ?", (user_id,))
    row = cursor.fetchone()
    conn.close()

    profile_data = dict(row) if row else {}
    if req.dob: profile_data["dob"] = req.dob
    if req.degree: profile_data["degree"] = req.degree
    if req.degree_stream: profile_data["degree_stream"] = req.degree_stream
    if req.degree_percentage is not None: profile_data["degree_cgpa"] = req.degree_percentage

    return check_eligibility(req.exam_id, profile_data)
