from pydantic import BaseModel
from typing import List, Optional

class AIRecommendationExplanation(BaseModel):
    verdict: str
    executive_summary: str
    key_advantages: List[str]
    actionable_bridge_plan: str
    roi_analysis: str
    is_fallback: bool = False
