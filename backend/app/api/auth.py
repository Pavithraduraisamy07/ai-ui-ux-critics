from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from backend.app.database.database import get_db
from backend.app.models.user import User
from backend.app.schemas.auth import RegisterRequest, LoginRequest
from backend.app.schemas.user import UserOut
from backend.app.core.security import get_password_hash, verify_password, create_access_token

router = APIRouter()

@router.post("/register")
def register(req: RegisterRequest, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.email == req.email.lower()).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    user = User(
        name=req.name.strip(),
        email=req.email.lower().strip(),
        password_hash=get_password_hash(req.password)
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    token = create_access_token({"sub": user.id, "email": user.email, "name": user.name})
    return {
        "success": True,
        "message": "Registration successful",
        "data": {
            "token": token,
            "user": UserOut.model_validate(user)
        }
    }

@router.post("/login")
def login(req: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == req.email.lower()).first()
    if not user or not verify_password(req.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    token = create_access_token({"sub": user.id, "email": user.email, "name": user.name})
    return {
        "success": True,
        "message": "Login successful",
        "data": {
            "token": token,
            "user": UserOut.model_validate(user)
        }
    }

@router.post("/logout")
def logout():
    return {"success": True, "message": "Logged out successfully"}
