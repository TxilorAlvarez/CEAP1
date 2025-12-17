from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional

from app.database import get_db
from app import models
from app.schemas import CourseCreate, CourseResponse
from app.dependencies import require_role  # si quieres proteger creación

router = APIRouter(prefix="/cursos", tags=["Cursos"])


@router.post(
    "/",
    response_model=CourseResponse,
    status_code=status.HTTP_201_CREATED,
    dependencies=[Depends(require_role(["admin", "asesor"]))],  # opcional si quieres solo staff
)
def create_course(payload: CourseCreate, db: Session = Depends(get_db)):
    # evitar código duplicado
    exists = db.query(models.Course).filter(models.Course.codigo == payload.codigo).first()
    if exists:
        raise HTTPException(status_code=400, detail="Código de curso ya existe")

    curso = models.Course(**payload.dict())
    db.add(curso)
    db.commit()
    db.refresh(curso)
    return curso


@router.get("/", response_model=List[CourseResponse])
def list_courses(
    categoria: Optional[str] = None,
    tipo_vehiculo: Optional[str] = None,
    db: Session = Depends(get_db),
):
    q = db.query(models.Course).filter(
        models.Course.activo == True,
        models.Course.is_public == True,
    )

    if categoria:
        q = q.filter(models.Course.categoria == categoria)

    if tipo_vehiculo:
        q = q.filter(models.Course.tipo_vehiculo == tipo_vehiculo)

    return q.order_by(models.Course.nombre).all()


@router.get("/{course_id}", response_model=CourseResponse)
def get_course(course_id: int, db: Session = Depends(get_db)):
    curso = (
        db.query(models.Course)
        .filter(
            models.Course.id == course_id,
            models.Course.activo == True,
            models.Course.is_public == True,
        )
        .first()
    )
    if not curso:
        raise HTTPException(status_code=404, detail="Curso no encontrado")
    return curso