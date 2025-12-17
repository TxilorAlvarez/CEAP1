# routers/inspecciones.py

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from datetime import date

from app.database import get_db
from app.models import PreoperationalInspection, Vehicle, Usuario
from app.schemas import InspeccionCreate, InspeccionResponse
from app.dependencies import get_current_user, require_role  

router = APIRouter(prefix="/inspecciones", tags=["Inspecciones"])


# ============================================================
# 🔐 PERMISOS
# ============================================================
def validar_permisos(usuario: Usuario):
    # Solo instructores o admin pueden CREAR inspecciones
    if usuario.rol not in ["instructor", "admin"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="No tienes permisos para realizar inspecciones."
        )


# ============================================================
# 📌 Crear inspección preoperacional (instructor / admin)
# ============================================================
@router.post("/", response_model=InspeccionResponse)
def crear_inspeccion(
    data: InspeccionCreate,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(get_current_user)
):
    validar_permisos(usuario)

    # 1. Validar que el vehículo existe
    vehiculo = db.query(Vehicle).filter(Vehicle.id == data.vehiculo_id).first()
    if not vehiculo:
        raise HTTPException(status_code=404, detail="Vehículo no encontrado")

    # 2. Validar que el instructor existe
    instructor = db.query(Usuario).filter(Usuario.id == data.instructor_id).first()
    if not instructor:
        raise HTTPException(status_code=404, detail="Instructor no encontrado")

    if instructor.rol != "instructor":
        raise HTTPException(status_code=400, detail="El usuario asignado no es un instructor")

    # 3. Validar inspección única por día
    inspeccion_existente = db.query(PreoperationalInspection).filter(
        PreoperationalInspection.vehiculo_id == data.vehiculo_id,
        PreoperationalInspection.dia == date.today()
    ).first()

    if inspeccion_existente:
        raise HTTPException(status_code=400, detail="Ya existe una inspección para este vehículo el día de hoy.")

    # 4. Crear inspección
    nueva = PreoperationalInspection(**data.model_dump())
    db.add(nueva)
    db.commit()
    db.refresh(nueva)

    return nueva


# ============================================================
# 📌 Obtener inspección por ID (admin / asesor)
# ============================================================
@router.get("/{inspeccion_id}", response_model=InspeccionResponse)
def obtener_inspeccion(
    inspeccion_id: int,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(require_role(["admin", "asesor"]))
):
    ins = db.query(PreoperationalInspection).filter(
        PreoperationalInspection.id == inspeccion_id
    ).first()

    if not ins:
        raise HTTPException(status_code=404, detail="Inspección no encontrada")

    return ins


# ============================================================
# 📌 Listado de inspecciones (admin / asesor)
# ============================================================
@router.get("/", response_model=list[InspeccionResponse])
def listar_inspecciones(
    vehiculo_id: int | None = None,
    instructor_id: int | None = None,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(require_role(["admin", "asesor"]))
):
    q = db.query(PreoperationalInspection)

    if vehiculo_id:
        q = q.filter(PreoperationalInspection.vehiculo_id == vehiculo_id)

    if instructor_id:
        q = q.filter(PreoperationalInspection.instructor_id == instructor_id)

    # Ojo: si tu modelo usa "dia" como fecha, ordenamos por "dia"
    return q.order_by(PreoperationalInspection.dia.desc()).all()


# ============================================================
# 📌 Eliminar inspección (solo admin)
# ============================================================
@router.delete("/{inspeccion_id}")
def eliminar_inspeccion(
    inspeccion_id: int,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(get_current_user)
):
    if usuario.rol != "admin":
        raise HTTPException(status_code=403, detail="Solo el administrador puede eliminar inspecciones.")

    ins = db.query(PreoperationalInspection).filter(
        PreoperationalInspection.id == inspeccion_id
    ).first()

    if not ins:
        raise HTTPException(status_code=404, detail="Inspección no encontrada")

    db.delete(ins)
    db.commit()

    return {"message": "Inspección eliminada correctamente"}