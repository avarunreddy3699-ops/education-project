from sqlalchemy import func
from sqlalchemy.orm import Session
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.exc import IntegrityError

from ..database import get_db
from ..deps import get_optional_user, require_user
from ..models import Course, Enrollment, Lesson, User

router = APIRouter(prefix="/courses", tags=["courses"])


@router.get("")
def list_courses(db: Session = Depends(get_db)):
    courses = db.query(Course).order_by(Course.created_at.desc()).all()
    out = []
    for c in courses:
        lc = (
            db.query(func.count(Lesson.id)).filter(Lesson.course_id == c.id).scalar() or 0
        )
        ec = (
            db.query(func.count(Enrollment.id))
            .filter(Enrollment.course_id == c.id)
            .scalar()
            or 0
        )
        out.append(
            {
                "id": c.id,
                "title": c.title,
                "summary": c.summary,
                "instructor": c.instructor,
                "durationMins": c.duration_mins,
                "level": c.level,
                "thumbnailHue": c.thumbnail_hue,
                "lessonCount": int(lc),
                "enrollmentCount": int(ec),
            }
        )
    return out


@router.get("/{course_id}")
def get_course(
    course_id: str,
    db: Session = Depends(get_db),
    user: User | None = Depends(get_optional_user),
):
    course = db.query(Course).filter(Course.id == course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    lessons = (
        db.query(Lesson)
        .filter(Lesson.course_id == course_id)
        .order_by(Lesson.order_index.asc())
        .all()
    )
    enrolled = False
    if user:
        enrolled = (
            db.query(Enrollment)
            .filter(
                Enrollment.user_id == user.id,
                Enrollment.course_id == course_id,
            )
            .first()
            is not None
        )
    return {
        "id": course.id,
        "title": course.title,
        "summary": course.summary,
        "description": course.description,
        "instructor": course.instructor,
        "durationMins": course.duration_mins,
        "level": course.level,
        "thumbnailHue": course.thumbnail_hue,
        "enrolled": enrolled,
        "lessons": [
            {
                "id": l.id,
                "title": l.title,
                "orderIndex": l.order_index,
                "durationMins": l.duration_mins,
                "content": l.content if enrolled else None,
            }
            for l in lessons
        ],
    }


@router.post("/{course_id}/enroll", status_code=201)
def enroll(
    course_id: str,
    db: Session = Depends(get_db),
    user: User = Depends(require_user),
):
    course = db.query(Course).filter(Course.id == course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    row = Enrollment(user_id=user.id, course_id=course_id)
    db.add(row)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=409, detail="Already enrolled")
    lessons = (
        db.query(Lesson)
        .filter(Lesson.course_id == course_id)
        .order_by(Lesson.order_index.asc())
        .all()
    )
    return {
        "message": "Enrolled",
        "course": {
            "id": course.id,
            "title": course.title,
            "lessons": [
                {
                    "id": l.id,
                    "title": l.title,
                    "orderIndex": l.order_index,
                    "durationMins": l.duration_mins,
                    "content": l.content,
                }
                for l in lessons
            ],
        },
    }
