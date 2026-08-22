from fastapi import APIRouter
from ..services.roi_service import calculate_high_leverage_topics

router = APIRouter(prefix="/api/roi", tags=["ROI & High-Leverage Topics"])

@router.get("/high-leverage")
def get_high_leverage_topics():
    topics = calculate_high_leverage_topics()
    return {
        "tagline": "Study this topic once, benefit across multiple competitive exams.",
        "total_analyzed_topics": len(topics),
        "high_leverage_topics": topics
    }
