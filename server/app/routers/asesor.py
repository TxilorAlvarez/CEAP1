# ==========================================================
# ASESOR - GESTIÓN DE ALUMNOS Y MATRÍCULAS
# ==========================================================
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.dependencies import require_role
from app import models, schemas
from sqlalchemy import func
from datetime import datetime

router = APIRouter(prefix="/asesor", tags=["Asesor"])

# ----------------------------------------------------------
# Dashboard del asesor
# ----------------------------------------------------------
@router.get("/dashboard")
def asesor_dashboard(db: Session = Depends(get_db), current_user=Depends(require_role(["asesor"]))):
    """
    Muestra resumen de ventas y matrículas del asesor
    """
    total_matriculas = db.query(models.Enrollment).count()
    total_pagos = db.query(func.sum(models.Payment.amount)).scalar() or 0
    alumnos = db.query(models.Usuario).filter(models.Usuario.rol == "alumno").count()
    return {
        "resumen": {
            "alumnos": alumnos,
            "matriculas": total_matriculas,
            "pagos_recibidos": total_pagos
        }
    }

# ----------------------------------------------------------
# Registrar nueva matrícula (asesor autorizado)
# ----------------------------------------------------------
@router.post("/matricular", response_model=schemas.EnrollmentResponse)
def matricular_alumno(payload: schemas.EnrollmentCreate, db: Session = Depends(get_db), current_user=Depends(require_role(["asesor"]))):
    curso = db.query(models.Course).filter(models.Course.id == payload.course_id).first()
    if not curso:
        raise HTTPException(status_code=404, detail="Curso no encontrado")

    enrollment = models.Enrollment(alumno_id=payload.alumno_id, course_id=curso.id)
    db.add(enrollment)
    db.commit()
    db.refresh(enrollment)
    return enrollment

# ----------------------------------------------------------
# Listar pagos pendientes
# ----------------------------------------------------------
@router.get("/pagos/pendientes")
def pagos_pendientes(db: Session = Depends(get_db), current_user=Depends(require_role(["asesor"]))):
    pendientes = db.query(models.Enrollment).filter(models.Enrollment.payment_status != "completo").all()
    return [{
        "alumno": f"{e.alumno.nombre} {e.alumno.apellidos}",
        "curso": e.course.nombre,
        "pagado": e.total_paid,
        "estado": e.payment_status
    } for e in pendientes]