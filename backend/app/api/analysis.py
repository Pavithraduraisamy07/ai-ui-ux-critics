from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Header
from sqlalchemy.orm import Session
import os, uuid, json, jwt
from backend.app.database.database import get_db
from backend.app.models.analysis import Analysis
from backend.app.core.config import settings
from backend.app.services.groq_service import analyze_ui_screenshot

router = APIRouter()

def get_current_user_id(authorization: str = Header(None)) -> str:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Unauthorized token missing")
    token = authorization.split(" ")[1]
    try:
        payload = jwt.decode(token, settings.JWT_SECRET, algorithms=[settings.ALGORITHM])
        return payload.get("sub")
    except Exception:
        raise HTTPException(status_code=401, detail="Invalid token")

@router.post("/analyze")
async def analyze_screenshot(
    image: UploadFile = File(...),
    user_id: str = Depends(get_current_user_id),
    db: Session = Depends(get_db)
):
    if not image.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image")

    ext = os.path.splitext(image.filename)[1] or ".png"
    filename = f"screenshot_{uuid.uuid4().hex}{ext}"
    filepath = os.path.join(settings.UPLOADS_DIR, filename)

    contents = await image.read()
    if len(contents) > 10 * 1024 * 1024:
        raise HTTPException(status_code=400, detail="Image exceeds 10MB limit")

    with open(filepath, "wb") as f:
        f.write(contents)

    rel_path = f"/uploads/{filename}"
    res = analyze_ui_screenshot(filepath, mime_type=image.content_type)

    analysis = Analysis(
        user_id=user_id,
        image_path=rel_path,
        overall_score=res.overall_score,
        visual_design_score=res.visual_design_score,
        usability_score=res.usability_score,
        accessibility_score=res.accessibility_score,
        layout_score=res.layout_score,
        typography_score=res.typography_score,
        color_score=res.color_score,
        issues=json.dumps([i.model_dump() for i in res.issues]),
        suggestions=json.dumps([s.model_dump() for s in res.suggestions]),
        strengths=json.dumps(res.strengths),
        summary=res.summary
    )

    db.add(analysis)
    db.commit()
    db.refresh(analysis)

    return {
        "success": True,
        "message": "Analysis completed successfully",
        "data": {
            "id": analysis.id,
            "userId": user_id,
            "imagePath": rel_path,
            "overallScore": analysis.overall_score,
            "visualDesignScore": analysis.visual_design_score,
            "usabilityScore": analysis.usability_score,
            "accessibilityScore": analysis.accessibility_score,
            "layoutScore": analysis.layout_score,
            "typographyScore": analysis.typography_score,
            "colorScore": analysis.color_score,
            "issues": res.issues,
            "suggestions": res.suggestions,
            "strengths": res.strengths,
            "summary": res.summary,
            "createdAt": analysis.created_at.isoformat()
        }
    }
