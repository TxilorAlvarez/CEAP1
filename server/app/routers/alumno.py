# ==========================================================
# ALUMNO - CONSULTA DE CURSOS Y CLASES
# ==========================================================
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.dependencies import require_role
from app import models, schemas

router = APIRouter(prefix="/alumno", tags=["Alumno"])

# ----------------------------------------------------------
# Dashboard del alumno
# ----------------------------------------------------------
@router.get("/dashboard")
def alumno_dashboard(db: Session = Depends(get_db), current_user=Depends(require_role(["alumno"]))):
    """
    Muestra el resumen del progreso y pagos del alumno
    """
    matriculas = db.query(models.Enrollment).filter(models.Enrollment.alumno_id == current_user.id).all()
    data = []
    for m in matriculas:
        data.append({
            "curso": m.course.nombre,
            "estado_pago": m.payment_status,
            "pagado": m.total_paid
        })
    return {"usuario": current_user.nombre, "matriculas": data}

# ----------------------------------------------------------
# Ver clases agendadas
# ----------------------------------------------------------
@router.get("/clases", response_model=list[schemas.ClassScheduleResponse])
def clases_agendadas(db: Session = Depends(get_db), current_user=Depends(require_role(["alumno"]))):
    return db.query(models.ClassSchedule).filter(models.ClassSchedule.alumno_id == current_user.id).all()

# ----------------------------------------------------------
# Ver historial de pagos
# ----------------------------------------------------------
@router.get("/pagos")
def pagos_alumno(db: Session = Depends(get_db), current_user=Depends(require_role(["alumno"]))):
    pagos = db.query(models.Payment).join(models.Enrollment).filter(models.Enrollment.alumno_id == current_user.id).all()
    return [{
        "fecha": p.date,
        "monto": p.amount,
        "concepto": p.concept
    } for p in pagos]