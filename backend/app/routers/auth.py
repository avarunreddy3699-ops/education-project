from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, EmailStr, Field
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import User
from ..security import create_access_token, hash_password, verify_password

router = APIRouter(prefix="/auth", tags=["auth"])


class RegisterBody(BaseModel):
    email: EmailStr
    password: Annotated[str, Field(min_length=8)]
    fullName: Annotated[str, Field(min_length=1, max_length=120)]


class LoginBody(BaseModel):
    email: EmailStr
    password: str


def user_public(u: User) -> dict:
    return {
        "id": u.id,
        "email": u.email,
        "fullName": u.full_name,
        "role": u.role,
    }


@router.post("/register")
def register(body: RegisterBody, db: Session = Depends(get_db)):
    if db.query(User).filter(User.email == body.email).first():
        raise HTTPException(status_code=409, detail="Email already registered")
    user = User(
        email=body.email,
        password_hash=hash_password(body.password),
        full_name=body.fullName,
        role="STUDENT",
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    token = create_access_token(sub=user.id, email=user.email, role=user.role)
    return {"user": user_public(user), "token": token}


@router.post("/login")
def login(body: LoginBody, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == body.email).first()
    if not user or not verify_password(body.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    token = create_access_token(sub=user.id, email=user.email, role=user.role)
    return {"user": user_public(user), "token": token}
