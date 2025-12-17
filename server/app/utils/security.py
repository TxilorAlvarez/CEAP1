from datetime import datetime, timedelta
from jose import jwt, JWTError
from passlib.context import CryptContext
import logging
import re

SECRET_KEY = "clave_super_secreta_para_dev"  # mover a .env en producción
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
logger = logging.getLogger("security")

def validar_fortaleza(password: str) -> bool:
    """
    Verifica que la contraseña cumpla con ciertos criterios de fortaleza:
    - Al menos 8 caracteres
    - Contiene letras mayúsculas
    - Contiene letras minúsculas
    - Contiene al menos un número
    - Contiene al menos un carácter especial
    """
    if len(password) < 8:
        return False
    if not re.search(r"[A-Z]", password):
        return False
    if not re.search(r"[a-z]", password):
        return False
    if not re.search(r"\d", password):
        return False
    if not re.search(r"[!@#$%^&*(),.?\":{}|<>]", password):
        return False
    return True

def _truncate_bcrypt(password: str) -> str:
    """
    Si la contraseña codificada en utf-8 excede los 72 bytes, la truncamos
    (bcrypt solo procesa los primeros 72 bytes). Emitimos una advertencia en logs.
    """
    b = password.encode("utf-8")
    if len(b) > 72:
        logger.warning("Password exceeds 72 bytes. Truncating to 72 bytes for bcrypt compatibility.")
        b = b[:72]
        return b.decode("utf-8", errors="ignore")
    return password

def crear_hash(password: str) -> str:
    # Primero validamos la fortaleza de la contraseña
    if not validar_fortaleza(password):
        raise ValueError("La contraseña no cumple con los criterios de robustez. Debe incluir al menos 8 caracteres, una mayúscula, una minúscula, un número y un carácter especial.")

    # Manejamos la longitud: truncado o hash previo (elige uno)
    pw = _truncate_bcrypt(password)  # o usa _pre_hash_if_needed(password) si decides usar hash previo.

    # Generamos el hash bcrypt
    return pwd_context.hash(pw)

def verificar_hash(password: str, hashed: str) -> bool:
    pw = _truncate_bcrypt(password)  # aplicar el mismo método que se usó en crear_hash
    return pwd_context.verify(pw, hashed)

def crear_token(data: dict) -> str:
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def decodificar_token(token: str) -> dict:
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload
    except JWTError as e:
        raise