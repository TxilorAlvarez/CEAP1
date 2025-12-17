# ==========================================================
# INSTRUCTOR - GESTIÓN DE CLASES Y REPORTES DE ENSEÑANZA
# ==========================================================
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime
from app.database import get_db
from app.dependencies import require_role
from app import models, schemas

router = APIRouter(prefix="/instructor", tags=["Instructor"])

# ----------------------------------------------------------
# Dashboard del instructor
# ----------------------------------------------------------
@router.get("/dashboard")
def instructor_dashboard(db: Session = Depends(get_db), current_user=Depends(require_role(["instructor"]))):
    """
    Clases asignadas para hoy y resumen semanal.
    """
    hoy = datetime.utcnow().date()
    inicio_semana = datetime.combine(hoy, datetime.min.time()) - timedelta(days=hoy.weekday())
    clases_hoy = db.query(models.ClassSchedule).filter(
        models.ClassSchedule.instructor_id == current_user.id,
        models.ClassSchedule.start_datetime >= datetime.combine(hoy, datetime.min.time())
    ).count()

    clases_semana = db.query(models.ClassSchedule).filter(
        models.ClassSchedule.instructor_id == current_user.id,
        models.ClassSchedule.start_datetime >= inicio_semana
    ).count()

    return {"clases_hoy": clases_hoy, "clases_semana": clases_semana}

# ----------------------------------------------------------
# Clases asignadas al instructor
# ----------------------------------------------------------
@router.get("/clases", response_model=list[schemas.ClassScheduleResponse])
def listar_clases(db: Session = Depends(get_db), current_user=Depends(require_role(["instructor"]))):
    clases = db.query(models.ClassSchedule).filter(models.ClassSchedule.instructor_id == current_user.id).all()
    return clases

# ----------------------------------------------------------
# Marcar clase como completada o cancelada
# ----------------------------------------------------------
@router.put("/clase/{clase_id}/estado")
def actualizar_estado_clase(clase_id: int, estado: str, db: Session = Depends(get_db), current_user=Depends(require_role(["instructor"]))):
    clase = db.query(models.ClassSchedule).get(clase_id)
    if not clase:
        raise HTTPException(status_code=404, detail="Clase no encontrada")
    clase.status = estado
    db.commit()
    return {"detail": f"Clase actualizada a {estado}"}