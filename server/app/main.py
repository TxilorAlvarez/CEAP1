# app/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import Base, engine
from app.routers import auth_router, admin, asesor, instructor, alumno, clases, inspecciones, cursos

# ------------------------------------------------------
# CREACIÓN DE TABLAS
# ------------------------------------------------------
Base.metadata.create_all(bind=engine)

# ------------------------------------------------------
# APLICACIÓN FASTAPI
# ------------------------------------------------------
app = FastAPI(title="API Academia de Conducción", version="1.0.0")

# ------------------------------------------------------
# CORS
# ------------------------------------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ------------------------------------------------------
# REGISTRO DE ROUTERS
# ------------------------------------------------------
app.include_router(auth_router.router)
app.include_router(admin.router)
app.include_router(asesor.router)
app.include_router(instructor.router)
app.include_router(alumno.router)
app.include_router(clases.router) 
app.include_router(inspecciones.router)
app.include_router(cursos.router)  # <-- AÑADIR


# ------------------------------------------------------
# RUTA PRINCIPAL
# ------------------------------------------------------
@app.get("/")
def root():
    return {"mensaje": "Bienvenido a la API de la Academia de Conducción 🚘"}