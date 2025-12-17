# routers/matriculas_router.py

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app import models, schemas
from app.database import get_db
from app.dependencies import get_current_user, require_role
import secrets
from app.utils import send_email  # función opcional


router = APIRouter(prefix="/matriculas", tags=["Matrículas"])

@router.post("/", status_code=201)
def registrar_matricula(
    payload: schemas.EnrollmentCreateFull,
    db: Session = Depends(get_db),
    current_user: models.Usuario = Depends(require_role(["admin", "asesor"]))
):
    # 1️⃣ Verificar curso
    curso = db.query(models.Course).filter(models.Course.id == payload.course_id).first()
    if not curso or not curso.activo:
        raise HTTPException(status_code=404, detail="Curso no encontrado o inactivo")

    # 2️⃣ Buscar si el alumno ya existe
    alumno = db.query(models.Usuario).filter(models.Usuario.correo == payload.user.correo).first()

    # 3️⃣ Crear usuario alumno si no existe
    if not alumno:
        temp_password = secrets.token_hex(4)  # Contraseña temporal
        alumno = models.Usuario(
            nombre=payload.user.nombre,
            apellidos=payload.user.apellidos,
            correo=payload.user.correo,
            password=temp_password,  # Idealmente hashea
            cedula=payload.user.cedula,
            telefono=payload.user.telefono,
            direccion=payload.user.direccion,
            categoria=payload.user.categoria,
            rol="alumno",
        )
        db.add(alumno)
        db.commit()
        db.refresh(alumno)

    # 4️⃣ Crear matrícula
    enrollment = models.Enrollment(
        alumno_id=alumno.id,
        course_id=curso.id,
    )
    db.add(enrollment)
    db.commit()
    db.refresh(enrollment)

    # 5️⃣ Calcular monto mínimo (30 %)
    minimo = curso.price * 0.3
    monto_pagado = payload.pago_monto if payload.pago_completo else max(payload.pago_monto or minimo, minimo)

    # 6️⃣ Registrar pago inicial
    pago = models.Payment(
        enrollment_id=enrollment.id,
        usuario_id=current_user.id,  # quien registró la transacción
        amount=monto_pagado,
        concept="Pago inicial" if monto_pagado == minimo else "Pago completo"
    )
    db.add(pago)

    # 7️⃣ Actualizar estado de pago
    enrollment.total_paid = monto_pagado
    if monto_pagado >= curso.price:
        enrollment.payment_status = "completo"
    elif monto_pagado >= minimo:
        enrollment.payment_status = "parcial"
    else:
        enrollment.payment_status = "pendiente"

    db.commit()
    db.refresh(enrollment)

    # 8️⃣ Enviar correo de confirmación (opcional)
    try:
        send_email(
            to=alumno.correo,
            subject="Confirmación de matrícula",
            body=f"""
            Hola {alumno.nombre},

            Te has matriculado en el curso {curso.nombre}.
            Valor del curso: ${curso.price:,.0f}
            Pago recibido: ${monto_pagado:,.0f}
            Estado: {enrollment.payment_status}

            ¡Bienvenido a nuestra academia!

            """,
        )
    except Exception as e:
        print(f"[WARN] No se pudo enviar correo: {e}")

    return {
        "detail": "Matrícula registrada correctamente",
        "alumno": alumno.correo,
        "curso": curso.nombre,
        "monto_pagado": monto_pagado,
        "estado_pago": enrollment.payment_status,
    }