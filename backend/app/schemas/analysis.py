from pydantic import BaseModel, Field
from typing import List, Literal
from datetime import datetime

class IssueItem(BaseModel):
    title: str
    severity: Literal["low", "medium", "high"]
    description: str
    recommendation: str

class SuggestionItem(BaseModel):
    title: str
    description: str
    priority: Literal["low", "medium", "high"]

class AnalysisOutput(BaseModel):
    overall_score: int = Field(ge=0, le=100)
    visual_design_score: int = Field(ge=0, le=100)
    usability_score: int = Field(ge=0, le=100)
    accessibility_score: int = Field(ge=0, le=100)
    layout_score: int = Field(ge=0, le=100)
    typography_score: int = Field(ge=0, le=100)
    color_score: int = Field(ge=0, le=100)
    summary: str
    strengths: List[str]
    issues: List[IssueItem]
    suggestions: List[SuggestionItem]

class AnalysisResponse(BaseModel):
    id: str
    user_id: str
    image_path: str
    overall_score: int
    visual_design_score: int
    usability_score: int
    accessibility_score: int
    layout_score: int
    typography_score: int
    color_score: int
    issues: List[IssueItem]
    suggestions: List[SuggestionItem]
    strengths: List[str]
    summary: str
    created_at: datetime

    class Config:
        from_attributes = True
