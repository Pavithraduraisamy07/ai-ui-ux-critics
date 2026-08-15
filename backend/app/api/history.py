from fastapi import APIRouter, Depends, HTTPException, Header
from sqlalchemy.orm import Session
import json, jwt
from backend.app.database.database import get_db
from backend.app.models.analysis import Analysis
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

@router.get("/history")
def get_history(user_id: str = Depends(get_current_user_id), db: Session = Depends(get_db)):
    items = db.query(Analysis).filter(Analysis.user_id == user_id).order_by(Analysis.created_at.desc()).all()
    out = []
    for item in items:
        out.append({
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
    return {"success": True, "message": "History retrieved", "data": out}

@router.get("/{analysis_id}")
def get_analysis_by_id(analysis_id: str, user_id: str = Depends(get_current_user_id), db: Session = Depends(get_db)):
    item = db.query(Analysis).filter(Analysis.id == analysis_id, Analysis.user_id == user_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Analysis not found")
    
    return {
        "success": True,
        "message": "Analysis report retrieved",
        "data": {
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
        }
    }

@router.delete("/{analysis_id}")
def delete_analysis(analysis_id: str, user_id: str = Depends(get_current_user_id), db: Session = Depends(get_db)):
    item = db.query(Analysis).filter(Analysis.id == analysis_id, Analysis.user_id == user_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Analysis not found")

    db.delete(item)
    db.commit()
    return {"success": True, "message": "Analysis deleted successfully"}
