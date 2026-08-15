from sqlalchemy import Column, String, Integer, Text, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime, timezone
import uuid
from backend.app.database.database import Base

class Analysis(Base):
    __tablename__ = "analyses"

    id = Column(String, primary_key=True, default=lambda: f"anl_{uuid.uuid4().hex[:12]}")
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    image_path = Column(String, nullable=False)
    overall_score = Column(Integer, nullable=False)
    visual_design_score = Column(Integer, nullable=False)
    usability_score = Column(Integer, nullable=False)
    accessibility_score = Column(Integer, nullable=False)
    layout_score = Column(Integer, nullable=False)
    typography_score = Column(Integer, nullable=False)
    color_score = Column(Integer, nullable=False)
    issues = Column(Text, nullable=False)  # JSON string
    suggestions = Column(Text, nullable=False)  # JSON string
    strengths = Column(Text, nullable=False)  # JSON string
    summary = Column(Text, nullable=False)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    user = relationship("User", back_populates="analyses")
