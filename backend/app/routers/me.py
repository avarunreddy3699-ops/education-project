from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import func
from sqlalchemy.orm import Session

from ..database import get_db
from ..deps import require_user
from ..models import Course, Enrollment, Lesson, User

router = APIRouter(prefix="/me", tags=["me"])


@router.get("")
def get_me(user: Annotated[User, Depends(require_user)], db: Session = Depends(get_db)):
    u = db.query(User).filter(User.id == user.id).first()
    if not u:
        raise HTTPException(status_code=404, detail="User not found")
    return {
        "id": u.id,
        "email": u.email,
        "fullName": u.full_name,
        "role": u.role,
        "createdAt": u.created_at.isoformat() if u.created_at else None,
    }


@router.get("/enrollments")
def my_enrollments(
    user: Annotated[User, Depends(require_user)], db: Session = Depends(get_db)
):
    rows = (
        db.query(Enrollment, Course)
        .join(Course, Enrollment.course_id == Course.id)
        .filter(Enrollment.user_id == user.id)
        .order_by(Enrollment.enrolled_at.desc())
        .all()
    )
    result = []
    for enr, course in rows:
        lesson_count = (
            db.query(func.count(Lesson.id)).filter(Lesson.course_id == course.id).scalar()
            or 0
        )
        result.append(
            {
                "enrolledAt": enr.enrolled_at.isoformat() if enr.enrolled_at else None,
                "course": {
                    "id": course.id,
                    "title": course.title,
                    "summary": course.summary,
                    "instructor": course.instructor,
                    "durationMins": course.duration_mins,
                    "level": course.level,
                    "thumbnailHue": course.thumbnail_hue,
                    "lessonCount": int(lesson_count),
                },
            }
        )
    return result
