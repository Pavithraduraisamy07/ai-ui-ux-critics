from fastapi import APIRouter, Depends, HTTPException, Header
from sqlalchemy.orm import Session
import json, jwt
from backend.app.database.database import get_db
from backend.app.models.user import User
from backend.app.models.analysis import Analysis
from backend.app.schemas.user import UserOut, UserUpdate
from backend.app.core.config import settings

router = APIRouter()

def get_current_user_id(authorization: str = Header(None)) -> str:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Unauthorized")
    token = authorization.split(" ")[1]
    try:
        payload = jwt.decode(token, settings.JWT_SECRET, algorithms=[settings.ALGORITHM])
        return payload.get("sub")
    except Exception:
        raise HTTPException(status_code=401, detail="Invalid token")

@router.get("/profile")
def get_profile(user_id: str = Depends(get_current_user_id), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    analyses = db.query(Analysis).filter(Analysis.user_id == user_id).order_by(Analysis.created_at.desc()).all()
    total_analyses = len(analyses)
    total_score = sum(a.overall_score for a in analyses)
    avg_score = round(total_score / total_analyses) if total_analyses > 0 else 0
    best_score = max((a.overall_score for a in analyses), default=0)

    recent = []
    for item in analyses[:5]:
        recent.append({
            "id": item.id,
            "userId": item.user_id,
            "imagePath": item.image_path,
            "overallScore": item.overall_score,
            "visualDesignScore": item.visual_design_score,
            "usabilityScore": item.usability_score,
            "accessibilityScore": item.accessibility_score,
            "layoutScore": item.layout_score,
            "typographyScore": item.typography_score,
            "colorScore": item.color_score,
            "issues": json.loads(item.issues),
            "suggestions": json.loads(item.suggestions),
            "strengths": json.loads(item.strengths),
            "summary": item.summary,
            "createdAt": item.created_at.isoformat()
        })

    return {
        "success": True,
        "message": "Profile data retrieved",
        "data": {
            "user": {
                "id": user.id,
                "name": user.name,
                "email": user.email,
                "createdAt": user.created_at.isoformat()
            },
            "stats": {
                "totalAnalyses": total_analyses,
                "averageScore": avg_score,
                "bestScore": best_score,
                "recentAnalyses": recent
            }
        }
    }

@router.put("/profile")
def update_profile(req: UserUpdate, user_id: str = Depends(get_current_user_id), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    if not req.name.strip():
        raise HTTPException(status_code=400, detail="Name cannot be empty")

    user.name = req.name.strip()
    db.commit()
    db.refresh(user)

    return {
        "success": True,
        "message": "Profile updated successfully",
        "data": {
            "id": user.id,
            "name": user.name,
            "email": user.email,
            "createdAt": user.created_at.isoformat()
        }
    }
