# ==========================================================
# ADMINISTRADOR - GESTIÓN Y REPORTES COMPLETOS
# ==========================================================
import io
import csv
from datetime import datetime, timedelta
from fastapi import APIRouter, Depends, HTTPException, Response
from sqlalchemy.orm import Session
from sqlalchemy import func

from app import models, schemas
from app.database import get_db
from app.dependencies import require_role

router = APIRouter(prefix="/admin", tags=["Administrador"])


# ==========================================================
# DASHBOARD EXTENDIDO
# ==========================================================
@router.get("/dashboard")
def admin_dashboard(db: Session = Depends(get_db), current_user=Depends(require_role(["admin"]))):
    """
    Dashboard con datos globales y métricas por curso, instructor y vehículo.
    """
    hoy = datetime.utcnow().date()
    inicio_dia = datetime.combine(hoy, datetime.min.time())
    fin_dia = datetime.combine(hoy, datetime.max.time())

    # --- Métricas globales ---
    total_alumnos = db.query(models.Usuario).filter(models.Usuario.rol == "alumno").count()
    total_instructores = db.query(models.Usuario).filter(models.Usuario.rol == "instructor").count()
    total_cursos = db.query(models.Course).filter(models.Course.activo == True).count()
    total_matriculas = db.query(models.Enrollment).count()
    total_pagos = db.query(func.sum(models.Payment.amount)).scalar() or 0

    # --- Clases y agenda ---
    clases_hoy = db.query(models.ClassSchedule).filter(
        models.ClassSchedule.start_datetime >= inicio_dia,
        models.ClassSchedule.start_datetime <= fin_dia
    ).all()
    total_clases_hoy = len(clases_hoy)

    # --- Por curso ---
    datos_cursos = []
    cursos = db.query(models.Course).all()
    for curso in cursos:
        count_matriculas = db.query(models.Enrollment).filter(models.Enrollment.course_id == curso.id).count()
        sum_pagos = (
            db.query(func.sum(models.Payment.amount))
            .join(models.Enrollment)
            .filter(models.Enrollment.course_id == curso.id)
            .scalar() or 0
        )
        datos_cursos.append({
            "curso": curso.nombre,
            "categoria": curso.categoria,
            "matriculas": count_matriculas,
            "ingresos": sum_pagos
        })

    # --- Por instructor ---
    instructores = db.query(models.Usuario).filter(models.Usuario.rol == "instructor").all()
    datos_instructores = []
    for inst in instructores:
        clases = db.query(models.ClassSchedule).filter(models.ClassSchedule.instructor_id == inst.id).count()
        datos_instructores.append({
            "instructor": f"{inst.nombre} {inst.apellidos}",
            "clases_asignadas": clases
        })

    # --- Vehículos ---
    vehiculos = db.query(models.Vehicle).all()
    datos_vehiculos = []
    for v in vehiculos:
        en_clase = db.query(models.ClassSchedule).filter(
            models.ClassSchedule.vehicle_id == v.id,
            models.ClassSchedule.status == "scheduled"
        ).count()
        datos_vehiculos.append({
            "vehiculo": v.placa,
            "en_clase": en_clase > 0
        })

    return {
        "resumen": {
            "alumnos": total_alumnos,
            "instructores": total_instructores,
            "cursos_activos": total_cursos,
            "matriculas_totales": total_matriculas,
            "pagos_totales": total_pagos,
            "clases_hoy": total_clases_hoy,
        },
        "porCurso": datos_cursos,
        "porInstructor": datos_instructores,
        "vehiculos": datos_vehiculos
    }


# ==========================================================
# REPORTES Y EXPORTACIÓN
# ==========================================================
@router.get("/reportes/resumen")
def obtener_resumen(tipo: str = "diario", db: Session = Depends(get_db), current_user=Depends(require_role(["admin"]))):
    ahora = datetime.utcnow()
    if tipo == "semanal":
        inicio = ahora - timedelta(days=7)
    elif tipo == "mensual":
        inicio = ahora - timedelta(days=30)
    else:
        inicio = ahora - timedelta(days=1)

    matriculas = db.query(models.Enrollment).filter(models.Enrollment.start_date >= inicio).count()
    pagos_total = db.query(func.sum(models.Payment.amount)).filter(models.Payment.date >= inicio).scalar() or 0
    clases_total = db.query(models.ClassSchedule).filter(models.ClassSchedule.start_datetime >= inicio).count()

    return {
        "rango": {"inicio": inicio, "fin": ahora},
        "metrica": tipo,
        "matriculas": matriculas,
        "pagos": pagos_total,
        "clases": clases_total,
    }

@router.get("/reportes/exportar")
def exportar_reporte(
    formato: str = "csv",
    tipo: str = "mensual",
    db: Session = Depends(get_db),
    current_user=Depends(require_role(["admin"]))
):
    """
    Exporta el reporte de matrículas y pagos en CSV o PDF (placeholder para PDF).
    """
    ahora = datetime.utcnow()
    inicio = ahora - timedelta(days=30 if tipo=="mensual" else 7)

    data = (
        db.query(models.Enrollment, models.Payment)
        .join(models.Payment, models.Payment.enrollment_id == models.Enrollment.id)
        .filter(models.Enrollment.start_date >= inicio)
        .all()
    )

    if formato == "csv":
        output = io.StringIO()
        writer = csv.writer(output)
        writer.writerow(["Alumno", "Curso", "Monto Pagado", "Fecha"])
        for enr, pay in data:
            writer.writerow([
                enr.alumno_id,
                enr.course_id,
                pay.amount,
                pay.date.strftime("%Y-%m-%d")
            ])
        response = Response(content=output.getvalue(), media_type="text/csv")
        response.headers["Content-Disposition"] = f"attachment; filename=reporte_{tipo}.csv"
        return response

    return {"detail": "Exportación a PDF pendiente de implementación"}


# ==========================================================
# PAGOS & FINANZAS
# ==========================================================
@router.get("/pagos")
def listar_pagos(estado: str = None, db: Session = Depends(get_db), current_user=Depends(require_role(["admin"]))):
    """
    Lista todos los pagos o por estado (pendiente, parcial, completo)
    """
    query = db.query(models.Enrollment).join(models.Usuario).join(models.Course)
    if estado:
        query = query.filter(models.Enrollment.payment_status == estado)
    data = query.all()

    resultados = []
    for enr in data:
        resultados.append({
            "alumno": f"{enr.alumno.nombre} {enr.alumno.apellidos}",
            "curso": enr.course.nombre,
            "pagado": enr.total_paid,
            "estado": enr.payment_status
        })
    return {"pagos": resultados}


# ==========================================================
# CONFIGURACIÓN DEL CEA
# ==========================================================
CONFIG = {
    "multa_cancelacion": 40000,
    "porcentaje_pago_inicial": 0.3,
    "bloque_horas": 2,
    "politicas": "Debe cancelar las clases con al menos 24 horas de anticipación."
}

@router.get("/configuracion")
def obtener_configuracion(current_user=Depends(require_role(["admin"]))):
    return CONFIG

@router.put("/configuracion")
def actualizar_configuracion(nuevos_datos: dict, current_user=Depends(require_role(["admin"]))):
    """
    Permite modificar valores globales (multa, porcentaje de pago, etc.)
    """
    CONFIG.update(nuevos_datos)
    return {"detail": "Configuración actualizada", "config": CONFIG}


# ==========================================================
# GESTIÓN DE USUARIOS Y VEHÍCULOS
# ==========================================================
@router.get("/usuarios", response_model=list[schemas.UsuarioResponse])
def listar_usuarios(rol: str = None, db: Session = Depends(get_db), current_user=Depends(require_role(["admin"]))):
    query = db.query(models.Usuario)
    if rol:
        query = query.filter(models.Usuario.rol == rol)
    return query.all()


@router.put("/usuarios/desactivar/{usuario_id}")
def desactivar_usuario(usuario_id: int, db: Session = Depends(get_db), current_user=Depends(require_role(["admin"]))):
    usuario = db.query(models.Usuario).get(usuario_id)
    if not usuario:
        raise HTTPException(status_code=404, detail="Usuario no encontrado")
    usuario.activo = False
    db.commit()
    return {"detail": f"Usuario {usuario.nombre} desactivado correctamente"}


@router.get("/vehiculos/estado")
def estado_vehiculos(db: Session = Depends(get_db), current_user=Depends(require_role(["admin"]))):
    vehiculos = db.query(models.Vehicle).all()
    data = []
    for v in vehiculos:
        en_clase = (
            db.query(models.ClassSchedule)
            .filter(models.ClassSchedule.vehicle_id == v.id)
            .filter(models.ClassSchedule.status == "scheduled")
            .count()
        )
        data.append({
            "id": v.id,
            "tipo": v.tipo,
            "placa": v.placa,
            "categoria": v.categoria,
            "en_clase": en_clase > 0
        })
    return {"vehiculos": data}