from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import datetime
from app.database import get_db
from app.dependencies import get_current_user, require_role
from app import models, schemas

router = APIRouter(prefix="/clases", tags=["Clases"])

# ==========================================================
# 📘 CLASES TEÓRICAS
# ==========================================================

@router.get("/teoricas/horarios", response_model=List[schemas.TheoreticalClassResponse])
def listar_clases_teoricas(
    categoria: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    query = db.query(models.TheoreticalClass).filter(models.TheoreticalClass.activo == True)
    if categoria:
        query = query.filter(models.TheoreticalClass.categoria == categoria)
    return query.order_by(models.TheoreticalClass.fecha).all()


@router.post("/teoricas/reservar")
def reservar_clase_teorica(
    clase_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(require_role(["alumno"]))
):
    clase = db.query(models.TheoreticalClass).get(clase_id)
    if not clase or not clase.activo:
        raise HTTPException(status_code=404, detail="Clase no encontrada o inactiva")

    # Verificar cupos
    reservas_ = db.query(models.ClassReservation).filter(
        models.ClassReservation.clase_teorica_id == clase_id
    ).count()
    if reservas_ >= clase.cupo_maximo:
        raise HTTPException(status_code=400, detail="Cupo máximo alcanzado")

    # Evitar doble reserva
    ya_reservada = db.query(models.ClassReservation).filter(
        models.ClassReservation.clase_teorica_id == clase_id,
        models.ClassReservation.alumno_id == current_user.id
    ).first()
    if ya_reservada:
        raise HTTPException(status_code=400, detail="Ya estás inscrito en esta clase")

    reserva = models.ClassReservation(alumno_id=current_user.id, clase_teorica_id=clase_id)
    db.add(reserva)
    db.commit()
    return {"detail": "Reserva registrada correctamente"}


@router.delete("/teoricas/cancelar")
def cancelar_reserva_teorica(
    clase_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(require_role(["alumno"]))
):
    reserva = db.query(models.ClassReservation).filter_by(
        clase_teorica_id=clase_id, alumno_id=current_user.id
    ).first()
    if not reserva:
        raise HTTPException(status_code=404, detail="Reserva no encontrada")
    db.delete(reserva)
    db.commit()
    return {"detail": "Reserva cancelada correctamente"}


@router.get("/teoricas/mis-reservas", response_model=List[schemas.TheoreticalClassResponse])
def mis_reservas(
    db: Session = Depends(get_db),
    current_user=Depends(require_role(["alumno"]))
):
    return (
        db.query(models.TheoreticalClass)
        .join(models.ClassReservation)
        .filter(models.ClassReservation.alumno_id == current_user.id)
        .all()
    )

# ---- ADMINISTRADOR ----
@router.post("/teoricas/crear", response_model=schemas.TheoreticalClassResponse)
def crear_clase_teorica(
    payload: schemas.TheoreticalClassCreate,
    db: Session = Depends(get_db),
    current_user=Depends(require_role(["admin"]))
):
    clase = models.TheoreticalClass(**payload.dict())
    db.add(clase)
    db.commit()
    db.refresh(clase)
    return clase


@router.put("/teoricas/{id}", response_model=schemas.TheoreticalClassResponse)
def actualizar_clase_teorica(
    id: int,
    payload: schemas.TheoreticalClassCreate,
    db: Session = Depends(get_db),
    current_user=Depends(require_role(["admin"]))
):
    clase = db.query(models.TheoreticalClass).get(id)
    if not clase:
        raise HTTPException(status_code=404, detail="Clase no encontrada")
    for key, value in payload.dict().items():
        setattr(clase, key, value)
    db.commit()
    db.refresh(clase)
    return clase


@router.delete("/teoricas/{id}")
def eliminar_clase_teorica(
    id: int,
    db: Session = Depends(get_db),
    current_user=Depends(require_role(["admin"]))
):
    clase = db.query(models.TheoreticalClass).get(id)
    if not clase:
        raise HTTPException(status_code=404, detail="Clase no encontrada")
    db.delete(clase)
    db.commit()
    return {"detail": "Clase teórica eliminada"}


# ==========================================================
# 🏍️ CLASES PRÁCTICAS
# ==========================================================

@router.get("/practicas/malla/{categoria}")
def obtener_malla(categoria: str):
    """Devuelve las etapas de práctica según la categoría."""
    malla = {
        "A2": ["Pista básica", "Tráfico controlado", "Pendientes", "Glorietas y cruces", "Evaluación final"],
        "B1": ["Pista", "Tráfico urbano", "Pendientes", "Glorietas", "Evaluación final"],
        "C1": ["Pista pesada", "Tráfico mixto", "Pendientes", "Glorietas", "Evaluación final"]
    }
    return {"categoria": categoria, "etapas": malla.get(categoria, [])}


@router.get("/practicas/disponibilidad")
def disponibilidad_practicas(
    categoria: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    """Consulta vehículos e instructores disponibles por categoría."""
    vehiculos = db.query(models.Vehicle).filter(models.Vehicle.activo == True)
    if categoria:
        vehiculos = vehiculos.filter(models.Vehicle.categoria == categoria)
    instructores = db.query(models.Usuario).filter(models.Usuario.rol == "instructor", models.Usuario.activo == True).all()
    return {
        "vehiculos": vehiculos.all(),
        "instructores": instructores
    }


@router.post("/practicas/agendar", response_model=schemas.PracticalClassResponse)
def agendar_practica(
    payload: schemas.PracticalClassCreate,
    db: Session = Depends(get_db),
    current_user=Depends(require_role(["alumno"]))
):
    practica = models.PracticalClass(
        alumno_id=current_user.id,
        instructor_id=payload.instructor_id,
        vehiculo_id=payload.vehiculo_id,
        categoria=payload.categoria,
        etapa=payload.etapa,
        fecha=payload.fecha,
        hora_inicio=payload.hora_inicio,
        hora_fin=payload.hora_fin,
    )
    db.add(practica)
    db.commit()
    db.refresh(practica)
    return practica


@router.delete("/practicas/cancelar")
def cancelar_practica(
    practica_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(require_role(["alumno"]))
):
    practica = db.query(models.PracticalClass).get(practica_id)
    if not practica or practica.alumno_id != current_user.id:
        raise HTTPException(status_code=404, detail="Práctica no encontrada o no autorizada")
    db.delete(practica)
    db.commit()
    return {"detail": "Clase práctica cancelada"}


@router.get("/practicas/mis-clases", response_model=List[schemas.PracticalClassResponse])
def listar_practicas(
    db: Session = Depends(get_db),
    current_user=Depends(require_role(["alumno"]))
):
    return (
        db.query(models.PracticalClass)
        .filter(models.PracticalClass.alumno_id == current_user.id)
        .order_by(models.PracticalClass.fecha)
        .all()
    )


@router.post("/practicas/registrar-finalizada")
def registrar_completada(
    practica_id: int,
    observaciones: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user=Depends(require_role(["instructor"]))
):
    """El instructor marca una práctica como completada."""
    practica = db.query(models.PracticalClass).get(practica_id)
    if not practica:
        raise HTTPException(status_code=404, detail="Práctica no encontrada")
    practica.estado = "completada"
    practica.observaciones = observaciones
    db.commit()
    return {"detail": "Clase práctica registrada como finalizada"}