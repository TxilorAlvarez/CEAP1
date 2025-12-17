from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from jose import JWTError
from sqlalchemy.orm import Session
from app.database import get_db
from app.utils.security import decodificar_token
from app import models

# Token que espera el esquema OAuth2 estándar de FastAPI
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")


# ============================================================
# 🔐 Obtener usuario actual a partir del token JWT
# ============================================================
def get_current_user(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
):
    try:
        payload = decodificar_token(token)  # tu función que decodifica el JWT
    except JWTError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token inválido o expirado",
            headers={"WWW-Authenticate": "Bearer"},
        )

    correo = payload.get("sub")
    if correo is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token inválido",
            headers={"WWW-Authenticate": "Bearer"},
        )

    user = db.query(models.Usuario).filter(models.Usuario.correo == correo).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Usuario no encontrado",
            headers={"WWW-Authenticate": "Bearer"},
        )

    return user


# ============================================================
# 🔒 Validación de roles (Admin, Asesor, Instructor, Alumno)
# ============================================================
def require_role(roles):
    """
    Permite aceptar uno o varios roles:
        - require_role("instructor")
        - require_role(["asesor", "admin"])
    """
    if isinstance(roles, str):
        roles = [roles]

    def role_checker(user: models.Usuario = Depends(get_current_user)):
        if user.rol not in roles and user.rol != "admin":
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail=f"Acceso denegado. Se requiere uno de los roles: {roles}"
            )
        return user

    return role_checker