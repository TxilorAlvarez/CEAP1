from pydantic import BaseModel, EmailStr, Field
from typing import Optional, Literal, List
from datetime import date, time, datetime

# ============================================================
# BASE DE USUARIO
# ============================================================
class UsuarioBase(BaseModel):
    nombre: str = Field(..., min_length=2, max_length=50)
    apellidos: Optional[str] = Field(None, min_length=2, max_length=50)
    correo: EmailStr
    cedula: Optional[str] = Field(None, min_length=5, max_length=20)
    telefono: Optional[str] = Field(None, min_length=7, max_length=15)
    direccion: Optional[str] = Field(None, max_length=150)
    categoria: Optional[str] = Field(None, description="A2, B1, C1")

class UsuarioCreate(UsuarioBase):
    password: str = Field(..., min_length=6, max_length=80)
    rol: Literal["admin", "instructor", "asesor", "alumno"] = "alumno"

class Login(BaseModel):
    correo: EmailStr
    password: str

class UsuarioResponse(UsuarioBase):
    id: int
    rol: str
    activo: bool

    model_config = {"from_attributes": True}  # Pydantic v2


# ============================================================
# VEHÍCULOS
# ============================================================
class VehiculoBase(BaseModel):
    tipo: str
    categoria: Optional[str] = None
    placa: Optional[str] = None
    marca: Optional[str] = None
    modelo: Optional[str] = None

class VehiculoCreate(VehiculoBase):
    pass

class VehiculoResponse(VehiculoBase):
    id: int
    model_config = {"from_attributes": True}  # Pydantic v2


# ============================================================
# CURSOS
# ============================================================
class CourseBase(BaseModel):
    codigo: str
    nombre: str
    descripcion: Optional[str] = None

    categoria: Optional[str] = None       # A2, B1, C1, empresa, drones, etc.
    tipo_vehiculo: Optional[str] = None   # "moto", "carro", "mixto", "ninguno"

    theory_hours: int = 0
    workshop_hours: int = 0
    practice_hours: int = 0

    theory_exams: int = 1
    practice_exams: int = 1

    duration_weeks: Optional[int] = None
    schedule_description: Optional[str] = None

    price: float = 0.0
    currency: str = "COP"
    activo: bool = True
    is_public: bool = True

class CourseCreate(CourseBase):
    pass

class CourseResponse(CourseBase):
    id: int
    model_config = {"from_attributes": True}  # Pydantic v2


# ============================================================
# AGENDAMIENTO
# ============================================================
class ClassScheduleBase(BaseModel):
    course_id: int
    alumno_id: int
    instructor_id: Optional[int] = None
    start_datetime: datetime
    duration_hours: Optional[float] = 2.0
    notes: Optional[str] = None

class ClassScheduleCreate(ClassScheduleBase):
    pass

class ClassScheduleResponse(ClassScheduleBase):
    id: int
    status: str
    penalty_applied: bool
    model_config = {"from_attributes": True}  # Pydantic v2


# ============================================================
# MATRÍCULA
# ============================================================
class EnrollmentCreate(BaseModel):
    alumno_id: int
    course_id: int

class EnrollmentResponse(BaseModel):
    id: int
    alumno_id: int
    course_id: int
    total_paid: float
    completed: bool
    model_config = {"from_attributes": True}  # Pydantic v2


# ============================================================
# INSPECCIÓN PREOPERACIONAL (NUEVO)
# ============================================================
class InspeccionBase(BaseModel):
    vehiculo_id: int
    instructor_id: int

    odometro: Optional[int] = None
    nivel_combustible: Optional[str] = None

    aceite_ok: bool = True
    refrigerante_ok: bool = True
    liquido_frenos_ok: bool = True
    direccion_ok: bool = True
    suspension_ok: bool = True
    frenos_ok: bool = True
    luces_ok: bool = True
    llantas_ok: bool = True
    limpiabrisas_ok: bool = True
    espejos_ok: bool = True
    claxon_ok: bool = True
    cinturones_ok: bool = True
    carroceria_ok: bool = True
    limpieza_ok: bool = True
    botiquin_ok: bool = True
    extintor_ok: bool = True
    triangulos_ok: bool = True
    herramientas_ok: bool = True
    documentos_ok: bool = True

    observaciones: Optional[str] = None
    estado: Literal["apto", "no_apto", "restringido"] = "apto"
    fotos_urls: Optional[List[str]] = None
    ubicacion: Optional[str] = None

class InspeccionCreate(InspeccionBase):
    pass

class InspeccionResponse(InspeccionBase):
    id: int
    fecha: datetime
    dia: date
    model_config = {"from_attributes": True}  # Pydantic v2


# ============================================================
# MATRÍCULA COMPLETA (ADMIN / ASESOR)
# ============================================================
class UsuarioCreateFromEnrollment(BaseModel):
    nombre: str
    apellidos: Optional[str] = None
    correo: EmailStr
    cedula: Optional[str] = None
    telefono: Optional[str] = None
    direccion: Optional[str] = None
    categoria: str  # Ej: A2, B1, C1
    model_config = {"from_attributes": True}  # Pydantic v2

class EnrollmentCreateFull(BaseModel):
    user: UsuarioCreateFromEnrollment
    course_id: int
    pago_monto: Optional[float] = None  # valor pagado (si paga más del mínimo)
    pago_completo: Optional[bool] = False


# ============================================================
# CLASES TEÓRICAS
# ============================================================
class TheoreticalClassBase(BaseModel):
    fecha: date
    hora_inicio: time
    hora_fin: time
    tema: str
    categoria: str
    cupo_maximo: int

class TheoreticalClassCreate(TheoreticalClassBase):
    pass

class TheoreticalClassResponse(TheoreticalClassBase):
    id: int
    activo: bool
    model_config = {"from_attributes": True}  # Pydantic v2


class ClassReservationResponse(BaseModel):
    id: int
    alumno_id: int
    clase_teorica_id: int
    fecha_reserva: datetime
    model_config = {"from_attributes": True}  # Pydantic v2


# ============================================================
# CLASES PRÁCTICAS
# ============================================================
class PracticalClassBase(BaseModel):
    categoria: str
    etapa: str
    fecha: date
    hora_inicio: time
    hora_fin: time

class PracticalClassCreate(PracticalClassBase):
    instructor_id: Optional[int] = None
    vehiculo_id: Optional[int] = None

class PracticalClassResponse(PracticalClassBase):
    id: int
    alumno_id: int
    estado: str
    observaciones: Optional[str] = None
    model_config = {"from_attributes": True}  # Pydantic v2


# ============================================================
# Chat IA
# ============================================================
class ChatMessageBase(BaseModel):
    contenido: str

class ChatMessageCreate(ChatMessageBase):
    session_id: Optional[int] = None
    canal: str = "web"  # "web" o "whatsapp"
    nombre: Optional[str] = None
    rol: Optional[str] = None  # visitante, alumno, instructor, asesor, admin
    telefono: Optional[str] = None

class ChatMessageResponse(BaseModel):
    session_id: int
    respuesta: str
    created_at: datetime
    model_config = {"from_attributes": True}  # Pydantic v2


class ChatHistoryMessage(BaseModel):
    remitente: str
    contenido: str
    created_at: datetime
    model_config = {"from_attributes": True}  # Pydantic v2


class ChatSessionResponse(BaseModel):
    id: int
    canal: str
    nombre: Optional[str] = None
    rol: Optional[str] = None
    telefono: Optional[str] = None
    estado: str
    created_at: datetime
    updated_at: datetime
    mensajes: List[ChatHistoryMessage]
    model_config = {"from_attributes": True}  # Pydantic v2