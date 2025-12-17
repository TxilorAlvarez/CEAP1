# app/models.py

import enum
from datetime import date, time, datetime

from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    Boolean,
    Date,
    Time,       # <- tipo SQLAlchemy para campos tipo hora
    DateTime,
    ForeignKey,
    Float,
    Enum,  UniqueConstraint   # <- tipo SQLAlchemy para columnas enumeradas
)
from sqlalchemy.orm import relationship

from app.database import Base

# ==========================================================
# ENUMS
# ==========================================================
class EstadoApto(str, enum.Enum):
    apto = "apto"
    no_apto = "no_apto"
    restringido = "restringido"


# ==========================================================
# USUARIOS
# ==========================================================
class Usuario(Base):
    __tablename__ = "usuarios"

    id = Column(Integer, primary_key=True, index=True)
    nombre = Column(String(50), nullable=False)
    apellidos = Column(String(50), nullable=True)
    correo = Column(String(150), unique=True, nullable=False, index=True)
    password = Column(String(255), nullable=False)
    cedula = Column(String(30), unique=True, nullable=True, index=True)
    telefono = Column(String(20), nullable=True)
    direccion = Column(String(150), nullable=True)
    categoria = Column(String(20), nullable=True)          # A2, B1, C1, etc.
    rol = Column(String(30), default="alumno")             # admin, instructor, asesor, alumno
    activo = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    vehicles = relationship("Vehicle", back_populates="responsable")
    schedules_as_instructor = relationship("ClassSchedule", back_populates="instructor", foreign_keys="ClassSchedule.instructor_id")
    schedules_as_alumno = relationship("ClassSchedule", back_populates="alumno", foreign_keys="ClassSchedule.alumno_id")
    enrollments = relationship("Enrollment", back_populates="alumno")
    payments = relationship("Payment", back_populates="usuario")


# ==========================================================
# VEHÍCULOS
# ==========================================================
class Vehicle(Base):
    __tablename__ = "vehicles"

    id = Column(Integer, primary_key=True, index=True)
    placa = Column(String(30), unique=True, nullable=False, index=True)
    tipo = Column(String(20), nullable=False)              # moto o carro
    categoria = Column(String(10), nullable=True)          # A2, B1, C1
    marca = Column(String(50), nullable=True)
    modelo = Column(String(50), nullable=True)
    anio = Column(Integer, nullable=True)
    condiciones = Column(Text, nullable=True)              # descripción general o estado
    responsable_id = Column(Integer, ForeignKey("usuarios.id"), nullable=True)

    # Relaciones
    responsable = relationship("Usuario", back_populates="vehicles")
    documents = relationship("VehicleDocument", back_populates="vehicle", cascade="all, delete")
    maintenances = relationship("MaintenanceRecord", back_populates="vehicle", cascade="all, delete")
    inspecciones_preop = relationship("PreoperationalInspection", back_populates="vehiculo", cascade="all, delete")

    # Relación existente con ClassSchedule
    schedules = relationship("ClassSchedule", back_populates="vehicle", cascade="all, delete")

    # Nueva relación con PracticalClass
    practical_classes = relationship("PracticalClass", back_populates="vehiculo", cascade="all, delete")

# ==========================================================
# DOCUMENTOS DE LOS VEHÍCULOS
# ==========================================================
class VehicleDocument(Base):
    __tablename__ = "vehicle_documents"

    id = Column(Integer, primary_key=True, index=True)
    vehicle_id = Column(Integer, ForeignKey("vehicles.id"), nullable=False)
    tipo = Column(String(50), nullable=False)  # soat, tecnomecanica, registro, etc.
    numero = Column(String(100), nullable=True)
    fecha_emision = Column(DateTime, nullable=True)
    fecha_vencimiento = Column(DateTime, nullable=True)
    observaciones = Column(Text, nullable=True)

    vehicle = relationship("Vehicle", back_populates="documents")


# ==========================================================
# MANTENIMIENTOS
# ==========================================================
class MaintenanceRecord(Base):
    __tablename__ = "maintenance_records"

    id = Column(Integer, primary_key=True, index=True)
    vehicle_id = Column(Integer, ForeignKey("vehicles.id"), nullable=False)
    fecha = Column(DateTime, default=datetime.utcnow)
    tipo = Column(String(100), nullable=True)             # preventivo / correctivo
    descripcion = Column(Text, nullable=True)
    proximo_mantenimiento = Column(DateTime, nullable=True)
    realizado_por = Column(String(150), nullable=True)

    vehicle = relationship("Vehicle", back_populates="maintenances")


# ==========================================================
# INSPECCIONES PREOPERACIONALES (PESV)
# ==========================================================
class PreoperationalInspection(Base):
    __tablename__ = "preoperational_inspections"

    id = Column(Integer, primary_key=True, index=True)
    vehiculo_id = Column(Integer, ForeignKey("vehicles.id"), nullable=False)
    instructor_id = Column(Integer, ForeignKey("usuarios.id"), nullable=False)

    fecha = Column(DateTime, default=datetime.utcnow, nullable=False)
    dia = Column(Date, default=date.today, nullable=False)

    odometro = Column(Integer, nullable=True)
    nivel_combustible = Column(String(20), nullable=True)  # lleno, 3/4, 1/2, etc.

    # Checklist PESV
    aceite_ok = Column(Boolean, default=True)
    refrigerante_ok = Column(Boolean, default=True)
    liquido_frenos_ok = Column(Boolean, default=True)
    direccion_ok = Column(Boolean, default=True)
    suspension_ok = Column(Boolean, default=True)
    frenos_ok = Column(Boolean, default=True)
    luces_ok = Column(Boolean, default=True)
    llantas_ok = Column(Boolean, default=True)
    limpiabrisas_ok = Column(Boolean, default=True)
    espejos_ok = Column(Boolean, default=True)
    claxon_ok = Column(Boolean, default=True)
    cinturones_ok = Column(Boolean, default=True)
    carroceria_ok = Column(Boolean, default=True)
    limpieza_ok = Column(Boolean, default=True)
    botiquin_ok = Column(Boolean, default=True)
    extintor_ok = Column(Boolean, default=True)
    triangulos_ok = Column(Boolean, default=True)
    herramientas_ok = Column(Boolean, default=True)
    documentos_ok = Column(Boolean, default=True)

    observaciones = Column(Text, nullable=True)
    estado = Column(Enum(EstadoApto), default=EstadoApto.apto, nullable=False)
    fotos_urls = Column(Text, nullable=True)
    ubicacion = Column(String(100), nullable=True)

    # Relaciones
    vehiculo = relationship("Vehicle", back_populates="inspecciones_preop")
    instructor = relationship("Usuario")

    __table_args__ = (
        UniqueConstraint("vehiculo_id", "dia", name="inspeccion_unica_por_dia"),
    )


# ==========================================================
# CURSOS
# ==========================================================
class Course(Base):
    __tablename__ = "courses"

    id = Column(Integer, primary_key=True, index=True)
    codigo = Column(String(50), unique=True, nullable=False, index=True)
    nombre = Column(String(150), nullable=False)
    descripcion = Column(Text, nullable=True)

    # Segmentación del curso
    categoria = Column(String(50), nullable=True)   # A2, B1, C1, refuerzo, empresa, drones, eléctricos, etc.
    tipo_vehiculo = Column(String(20), nullable=True)  # "moto", "carro", "mixto", "ninguno"

    # Horas
    theory_hours = Column(Integer, default=0)
    workshop_hours = Column(Integer, default=0)
    practice_hours = Column(Integer, default=0)

    # Exámenes
    theory_exams = Column(Integer, nullable=False, default=1)
    practice_exams = Column(Integer, nullable=False, default=1)

    # Duración y horarios
    duration_weeks = Column(Integer, nullable=True)          # semanas estimadas para completar el curso
    schedule_description = Column(Text, nullable=True)       # ej: "Lunes a Viernes 6pm-8pm, Sábados 8am-12pm"

    # Negocio
    price = Column(Float, default=0.0)
    currency = Column(String(10), nullable=False, default="COP")
    activo = Column(Boolean, default=True)
    is_public = Column(Boolean, nullable=False, default=True)  # visible en la web/landing

    # Relaciones que ya tenías
    schedules = relationship("ClassSchedule", back_populates="course")
    enrollments = relationship("Enrollment", back_populates="course")


# ==========================================================
# AGENDAMIENTO / CLASES
# ==========================================================
class ClassSchedule(Base):
    __tablename__ = "class_schedules"

    id = Column(Integer, primary_key=True, index=True)
    course_id = Column(Integer, ForeignKey("courses.id"), nullable=False)
    vehicle_id = Column(Integer, ForeignKey("vehicles.id"), nullable=True)
    instructor_id = Column(Integer, ForeignKey("usuarios.id"), nullable=True)
    alumno_id = Column(Integer, ForeignKey("usuarios.id"), nullable=True)
    start_datetime = Column(DateTime, nullable=False)
    duration_hours = Column(Float, default=2.0)  # Bloques de 2 horas
    status = Column(String(30), default="scheduled")  # scheduled, completed, cancelled
    notes = Column(Text, nullable=True)
    penalty_applied = Column(Boolean, default=False)  # Para saber si aplicó multa

    course = relationship("Course", back_populates="schedules")
    vehicle = relationship("Vehicle", back_populates="schedules")
    instructor = relationship("Usuario", foreign_keys=[instructor_id], back_populates="schedules_as_instructor")
    alumno = relationship("Usuario", foreign_keys=[alumno_id], back_populates="schedules_as_alumno")


# ==========================================================
# MATRÍCULAS
# ==========================================================
class Enrollment(Base):
    __tablename__ = "enrollments"

    id = Column(Integer, primary_key=True, index=True)
    alumno_id = Column(Integer, ForeignKey("usuarios.id"), nullable=False)
    course_id = Column(Integer, ForeignKey("courses.id"), nullable=False)
    start_date = Column(DateTime, default=datetime.utcnow)
    completed = Column(Boolean, default=False)
    total_paid = Column(Float, default=0.0)  # cuánto ha pagado
    payment_status = Column(String(30), default="pendiente")  # pendiente / parcial / completo

    alumno = relationship("Usuario", back_populates="enrollments")
    course = relationship("Course", back_populates="enrollments")
    payments = relationship("Payment", back_populates="enrollment")

# ==========================================================
# PAGOS
# ==========================================================
class Payment(Base):
    __tablename__ = "payments"

    id = Column(Integer, primary_key=True, index=True)
    enrollment_id = Column(Integer, ForeignKey("enrollments.id"), nullable=False)
    usuario_id = Column(Integer, ForeignKey("usuarios.id"), nullable=False)
    amount = Column(Float, nullable=False)
    concept = Column(String(100), nullable=True)  # Ej: "Pago inicial", "Pago completo", "Multa"
    date = Column(DateTime, default=datetime.utcnow)

    enrollment = relationship("Enrollment", back_populates="payments")
    usuario = relationship("Usuario", back_populates="payments")

    # ==========================================================
# CLASES TEÓRICAS
# ==========================================================
class TheoreticalClass(Base):
    __tablename__ = "theoretical_classes"

    id = Column(Integer, primary_key=True, index=True)
    fecha = Column(Date, nullable=False)
    hora_inicio = Column(Time, nullable=False)
    hora_fin = Column(Time, nullable=False)
    tema = Column(String(150), nullable=False)
    categoria = Column(String(10), nullable=False)  # A2, B1, C1
    cupo_maximo = Column(Integer, default=40)
    activo = Column(Boolean, default=True)

    reservas = relationship("ClassReservation", back_populates="clase_teorica")


class ClassReservation(Base):
    __tablename__ = "class_reservations"

    id = Column(Integer, primary_key=True, index=True)
    alumno_id = Column(Integer, ForeignKey("usuarios.id"), nullable=False)
    clase_teorica_id = Column(Integer, ForeignKey("theoretical_classes.id"), nullable=False)
    fecha_reserva = Column(DateTime, default=datetime.utcnow)

    alumno = relationship("Usuario")
    clase_teorica = relationship("TheoreticalClass", back_populates="reservas")


# ==========================================================
# CLASES PRÁCTICAS
# ==========================================================
class PracticalClass(Base):
    __tablename__ = "practical_classes"

    id = Column(Integer, primary_key=True, index=True)
    alumno_id = Column(Integer, ForeignKey("usuarios.id"), nullable=False)
    instructor_id = Column(Integer, ForeignKey("usuarios.id"), nullable=True)
    vehiculo_id = Column(Integer, ForeignKey("vehicles.id"), nullable=True)
    categoria = Column(String(10), nullable=False)      # A2, B1, C1
    etapa = Column(String(50), nullable=False)           # pista, tráfico, etc.
    fecha = Column(Date, nullable=False)
    hora_inicio = Column(Time, nullable=False)
    hora_fin = Column(Time, nullable=False)
    estado = Column(String(20), default="programada")    # programada, completada, cancelada
    observaciones = Column(Text, nullable=True)

    alumno = relationship("Usuario", foreign_keys=[alumno_id])
    instructor = relationship("Usuario", foreign_keys=[instructor_id])
    
    # Relación corregida con Vehicle
    vehiculo = relationship("Vehicle", back_populates="practical_classes", foreign_keys=[vehiculo_id])


# ==========================================================
# CHATBOT: SESIONES Y MENSAJES
# ==========================================================
class ChatSession(Base):
    __tablename__ = "chat_sessions"

    id = Column(Integer, primary_key=True, index=True)
    canal = Column(String(20), nullable=False)  # "web", "whatsapp", etc.
    user_id = Column(Integer, ForeignKey("usuarios.id"), nullable=True)
    telefono = Column(String(30), nullable=True)  # para WhatsApp u otros
    nombre = Column(String(100), nullable=True)
    rol = Column(String(30), nullable=True)  # visitante, alumno, instructor, admin, asesor, etc.

    estado = Column(String(20), nullable=False, default="abierta")  # abierta, cerrada
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(
        DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False
    )

    mensajes = relationship("ChatMessage", back_populates="sesion", cascade="all, delete-orphan")
    usuario = relationship("Usuario", backref="chat_sessions")


class ChatMessage(Base):
    __tablename__ = "chat_messages"

    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(
        Integer,
        ForeignKey("chat_sessions.id", ondelete="CASCADE"),
        nullable=False,
    )
    remitente = Column(String(20), nullable=False)  # "usuario", "bot", "asesor"
    contenido = Column(Text, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)

    sesion = relationship("ChatSession", back_populates="mensajes")