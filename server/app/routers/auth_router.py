from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
import secrets
from app.schemas import EnrollmentResponse, EnrollmentCreate, ClassScheduleCreate, ClassScheduleResponse 

from app import models
from app.schemas import UsuarioCreate, Login, UsuarioResponse
from app.database import get_db
from app.utils.security import crear_hash, verificar_hash, crear_token
from app.dependencies import get_current_user, require_role 
from app.utils.security import decodificar_token


router = APIRouter(prefix="/auth", tags=["Autenticación"])

# Token temporal para restablecimiento (solo demo).
# En producción → almacenarlo en BD con expiración.
_password_reset_store: dict[str, dict] = {}


# ---------------------------------------------------------------------
# REGISTRO
# ---------------------------------------------------------------------
@router.post("/register", response_model=UsuarioResponse)
def registrar(usuario: UsuarioCreate, db: Session = Depends(get_db)):

    # Verificar correo único
    existe_correo = (
        db.query(models.Usuario)
        .filter(models.Usuario.correo == usuario.correo)
        .first()
    )
    if existe_correo:
        raise HTTPException(status_code=400, detail="El correo ya está registrado")

    # Verificar cédula única
    if usuario.cedula:
        existe_cedula = (
            db.query(models.Usuario)
            .filter(models.Usuario.cedula == usuario.cedula)
            .first()
        )
        if existe_cedula:
            raise HTTPException(status_code=400, detail="La cédula ya está registrada")

    hashed_password = crear_hash(usuario.password)

    nuevo = models.Usuario(
        nombre=usuario.nombre,
        apellidos=usuario.apellidos,
        correo=usuario.correo,
        password=hashed_password,
        cedula=usuario.cedula,
        telefono=usuario.telefono,
        direccion=usuario.direccion,
        categoria=usuario.categoria,
        rol=usuario.rol,
    )

    db.add(nuevo)
    db.commit()
    db.refresh(nuevo)

    return nuevo


# ---------------------------------------------------------------------
# LOGIN
# ---------------------------------------------------------------------
@router.post("/login", response_model=dict)
def login(datos: Login, db: Session = Depends(get_db)):

    usuario = (
        db.query(models.Usuario)
        .filter(models.Usuario.correo == datos.correo)
        .first()
    )

    if not usuario or not verificar_hash(datos.password, usuario.password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Credenciales inválidas",
        )

    token = crear_token({
        "sub": usuario.correo,
        "id": usuario.id,
        "rol": usuario.rol
    })

    # Mapea rutas según rol del usuario
    dashboard_map = {
        "admin": "/dashboard/admin",
        "instructor": "/dashboard/instructor",
        "asesor": "/dashboard/asesor",
        "alumno": "/dashboard/alumno",
    }

    return {
        "access_token": token,
        "token_type": "bearer",
        "usuario": {
            "id": usuario.id,
            "nombre": usuario.nombre,
            "apellidos": usuario.apellidos,
            "correo": usuario.correo,
            "rol": usuario.rol
        },
        "dashboard": dashboard_map.get(usuario.rol, "/dashboard")
    }


# ---------------------------------------------------------------------
# REQUEST RESET PASSWORD
# ---------------------------------------------------------------------
@router.post("/password-reset-request", response_model=dict)
def password_reset_request(correo: str, db: Session = Depends(get_db)):

    user = (
        db.query(models.Usuario)
        .filter(models.Usuario.correo == correo)
        .first()
    )

    # Nunca revelar si existe o no
    if not user:
        return {"message": "Si el correo existe, recibirás instrucciones."}

    token = secrets.token_urlsafe(32)
    expires_at = datetime.utcnow() + timedelta(hours=1)

    _password_reset_store[token] = {
        "correo": correo,
        "expires_at": expires_at
    }

    # PRODUCCIÓN → enviar email con link
    return {
        "message": "Token generado (solo pruebas).",
        "token": token
    }


# ---------------------------------------------------------------------
# CONFIRM RESET PASSWORD
# ---------------------------------------------------------------------
@router.post("/password-reset", response_model=dict)
def password_reset(token: str, new_password: str, db: Session = Depends(get_db)):

    info = _password_reset_store.get(token)
    if not info:
        raise HTTPException(status_code=400, detail="Token inválido o expirado")

    if info["expires_at"] < datetime.utcnow():
        _password_reset_store.pop(token, None)
        raise HTTPException(status_code=400, detail="Token expirado")

    correo = info["correo"]

    usuario = (
        db.query(models.Usuario)
        .filter(models.Usuario.correo == correo)
        .first()
    )
    if not usuario:
        raise HTTPException(status_code=400, detail="Usuario no encontrado")

    usuario.password = crear_hash(new_password)
    db.commit()

    _password_reset_store.pop(token, None)

    return {"message": "Contraseña actualizada correctamente"}


# ---------------------------------------------------------------------
# MATRICULAS (VENTA DE UN CURSO)
# ---------------------------------------------------------------------

@router.post("/matriculas", response_model=EnrollmentResponse)
def create_enrollment(payload: EnrollmentCreate, db: Session = Depends(get_db)):
    # verificar si ya está matriculado
    exists = db.query(models.Enrollment).filter(
        models.Enrollment.alumno_id == payload.alumno_id,
        models.Enrollment.course_id == payload.course_id
    ).first()

    if exists:
        raise HTTPException(status_code=400, detail="El alumno ya está matriculado en este curso")

    course = db.query(models.Course).filter(models.Course.id == payload.course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Curso no encontrado")

    enrollment = models.Enrollment(
        alumno_id=payload.alumno_id,
        course_id=payload.course_id,
        total_paid=course.price
    )
    db.add(enrollment)
    db.commit()
    db.refresh(enrollment)
    return enrollment


# ---------------------------------------------------------------------
# AGENDA DE CLASES (Calendario)
# ---------------------------------------------------------------------
@router.post("/agendar", response_model=ClassScheduleResponse)
def schedule_class(payload: ClassScheduleCreate, db: Session = Depends(get_db)):
    # Verificar que el alumno esté matriculado
    enrolled = db.query(models.Enrollment).filter(
        models.Enrollment.alumno_id == payload.alumno_id,
        models.Enrollment.course_id == payload.course_id
    ).first()
    if not enrolled:
        raise HTTPException(status_code=400, detail="El alumno no está matriculado en este curso")

    # Crear clase
    clase = models.ClassSchedule(
        course_id=payload.course_id,
        alumno_id=payload.alumno_id,
        instructor_id=payload.instructor_id,
        start_datetime=payload.start_datetime,
        duration_hours=payload.duration_hours,
        notes=payload.notes,
    )
    db.add(clase)
    db.commit()
    db.refresh(clase)
    return clase

# ---------------------------------------------------------------------
# CANCELAR CLASES (Practica)
# ---------------------------------------------------------------------
@router.put("/cancelar/{schedule_id}")
def cancel_class(schedule_id: int, db: Session = Depends(get_db)):
    clase = db.query(models.ClassSchedule).filter(models.ClassSchedule.id == schedule_id).first()
    if not clase:
        raise HTTPException(status_code=404, detail="Clase no encontrada")

    now = datetime.utcnow()
    hours_diff = (clase.start_datetime - now).total_seconds() / 3600

    multa = 0
    if hours_diff < 24:
        multa = 40000 * clase.duration_hours  # multa por hora
        clase.penalty_applied = True

    clase.status = "cancelled"
    db.commit()
    return {"detail": "Clase cancelada", "multa": multa}