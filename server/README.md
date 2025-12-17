
```markdown
# 🚘 **CEAPI - Centro de Enseñanza Automovilística Profesional Inteligente**

---

## 🧩 Componentes principales

El proyecto está dividido en **dos módulos principales**:

| Componente | Tecnología | Descripción |
|-------------|-------------|-------------|
| 🖥️ **Frontend** | React + Zod + React Hook Form + Jest | Vistas responsive, validaciones y pruebas de interfaz |
| ⚙️ **Backend** | Python + FastAPI + SQLAlchemy + JWT | Lógica del negocio, seguridad, endpoints REST |

---

## 🧱 Estructura del proyecto

```
ls -a 
ls -all 

---

## ⚙️ Requerimientos previos

🧰 **Instala las siguientes herramientas:**
- Python **3.10+**
- Node.js **18+**
- Git
- SQLite (ya incluido en Python)
- Visual Studio Code (recomendado)

---

## 🚀 Guía para desarrolladores (Backend)

A continuación, se detallan los pasos para levantar el servidor **FastAPI** correctamente 👇

---

### 1️⃣ **Clonar el repositorio**

```bash
git clone https://github.com/williamsanchez0721/CEAPI.git
cd CEAPI
```

---

### 2️⃣ **Entrar en la carpeta del backend**

```bash
cd server
```

---

### 3️⃣ **Crear el entorno virtual**

**🔹 En Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```

**🔹 En Mac/Linux:**
```bash
python3 -m venv venv
source venv/bin/activate
```

---

### 4️⃣ **Instalar las dependencias**

```bash
pip install -r requirements.txt
```

---

### 5️⃣ **Iniciar el servidor local**

Ejecuta este comando dentro de la carpeta `server/`:

```bash
uvicorn app.main:app --reload

```

'''
## sugerencias para liberar espacio:

Elimina el caché de pip:
bash
pip cache purge
Elimina entornos virtuales antiguos (si tienes varios):
bash
rm -rf ~/CEAPI/backend/venv  # o el path donde esté tu venv
Libera espacio en /tmp (si es necesario):
bash
sudo rm -rf /tmp/*
Verifica cuánto espacio tienes disponible:
bash
df -h

# Borra todas las carpetas __pycache__ recursivamente
find . -type d -name "__pycache__" -exec rm -r {} +
'''

**💡 Explicación:**
- `app.main` → indica el archivo `main.py` dentro de la carpeta `app`.  
- `app` → el nombre de la variable principal `app = FastAPI(...)` en ese archivo.  
- `--reload` → habilita recarga automática al guardar cambios.

---

### ✅ **Servidor listo**

📍 Abre en tu navegador:

> 🔗 **Swagger Docs (API visual):** [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)  
> 🔗 **Swagger Docs (API visual):** [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/redoc)  
> 🔗 **Health check (inicio):** [http://127.0.0.1:8000/](http://127.0.0.1:8000/)

---

## 🔐 Funcionalidades principales del Backend

### 👤 Autenticación y Roles
- Registro con correo y contraseña.
- Inicio de sesión seguro con JWT.
- Logins sociales (Google OAuth próximamente).
- Roles definidos: `administrador`, `asesor`, `instructor`, `aprendiz`.

---
---

# CEAPI

## 🤖 Asistente Inteligente (IA)

---

#### 🕐 Atención continua y eficiente 24/7
    - Disponible los 365 días del año, las 24 horas del día, brindando respuestas inmediatas a visitantes, alumnos y aspirantes.
    - Permite que los asesores humanos se enfoquen en casos complejos o en atención personalizada.
#### 💬 Asistente multicanal
    - Chat web inteligente integrado en la página de la academia, preparado para resolver preguntas frecuentes, confirmar matrículas y guiar el proceso de inscripción.
    - Asistente WhatsApp con capacidad para gestionar más de 100 conversaciones simultáneas, ofreciendo información sobre horarios, cursos y requisitos.
#### 🎓 Chatbot educativo
    - Diseñado para acompañar al alumno durante su formación: explica normas de tránsito, técnicas de conducción y recordatorios de clases o evaluaciones.
    - Refuerza el aprendizaje mediante respuestas naturales y cercanas en tiempo real.
#### 🧠 Integración con modelos de lenguaje avanzados
    - Preparado para futuras integraciones con OpenAI, Anthropic o HuggingFace, ampliando sus capacidades para ofrecer asistencia legal, educativa y administrativa con lenguaje natural.
    - Permite personalizar las interacciones para cada tipo de curso o perfil de estudiante.
#### 🧩 Beneficios para el equipo humano
    - Libera al personal de tareas repetitivas (como consultas básicas y recordatorios), permitiendo que los asesores se enfoquen en escuchar, orientar y acompañar mejor a los estudiantes.
    - Mejora la eficiencia general de la academia y crea un ambiente más profesional y moderno.
    - Potencia la formación continua del personal al integrarse con análisis de conversaciones y detección de oportunidades de mejora en la atención.
#### 🚗 Resultados esperados
    - Mayor satisfacción de alumnos y visitantes.
    - Incremento de matrículas por atención rápida y automatizada.
    - Optimización del tiempo de los asesores y reducción de la carga operativa.
    - Imagen de innovación y modernidad del CEA ante el público.
---
---


### 📘 Clases Teóricas y Prácticas
    - Asignación inteligente de temas: evita repeticiones y asegura la cobertura completa del plan de estudios.
    - Capacidad operativa optimizada: hasta 44 alumnos por turno (6:00 a.m. – 10:00 p.m.) para clases teóricas.
    - Programación automática en línea: asignación de horarios teóricos y prácticos según disponibilidad de estudiantes, instructores y aulas.
    - Validación de prerequisitos: el sistema verifica automáticamente que cada alumno haya aprobado el examen teórico antes de avanzar a las prácticas.
    
    - Gestión práctica integral: permite asignar vehículos e instructores, registrar asistencias y emitir reportes digitales de progreso.
    - Control de inasistencias y sanciones: gestión automática de multas o reprogramaciones según políticas establecidas.
    - Recordatorios automáticos: envíos por WhatsApp o correo electrónico a alumnos e instructores para evitar ausencias y optimizar la asistencia.
    - Historial académico digital: visualización del avance por alumno, instructor y tipo de clase, accesible en tiempo real

---
---


### 🚗 Gestión de Vehículos
    - Registro detallado de flota: identificación de autos, motos y vehículos especiales, con asignación de instructores responsables.
    - Gestión documental centralizada: monitoreo de SOAT, técnico–mecánica, tarjeta de propiedad y registro Aulapp.
    - Alertas preventivas: notificación automática de vencimientos e inspecciones próximas.
    - Control de mantenimiento: registro de intervenciones, kilometrajes y estado operativo del vehículo.
    - Historial de uso: trazabilidad de clases dictadas, instructores asignados y horas de operación.
    - Reportes de disponibilidad: consulta en tiempo real de vehículos activos, en mantenimiento o asignados a clase.
    - Auditoría y transparencia: respaldo histórico de inspecciones, incidentes, observaciones y reportes fotográficos.

---

## 🧪 **Pruebas**

### 🧩 Backend:
Ejecuta las pruebas con Pytest:

```bash
pytest
```

### 🧩 Frontend:
Los componentes React podrán probarse con Jest:

```bash
npm test
```

---

## 🌐 **Colaboración entre equipos**

1. Obtener la última versión del código:
   ```bash
   git pull origin main
   ```

2. Crear una nueva rama de desarrollo:
   ```bash
   git checkout -b backend-clases
   ```

3. Subir los cambios:
   ```bash
   git add .
   git commit -m "Agregado endpoint /clases para programación de turnos prácticos"
   git push origin backend-clases
   ```

4. Hacer *Pull Request* hacia la rama `main`.


Traer cambios remotos y rebasar
Desde tu proyecto:
    git fetch origin
    git pull --rebase origin main

    git fetch origin descarga lo nuevo del remoto.
    git pull --rebase origin main aplica tus commits “encima” de lo que ya hay en origin/main.
Si no hay conflictos, después simplemente:

bash
    git push origin main
---

## 🧩 **Variables de entorno (para producción)**

Crea un archivo `.env` dentro de `backend/` con los siguientes campos:

```
SECRET_KEY=clave_secreta_segura
DATABASE_URL=sqlite:///./academia.db
GOOGLE_CLIENT_ID=tu_client_id_google
ENVIRONMENT=development
```

---

## 📘 **Notas técnicas útiles**

- Iniciar el servidor localmente:
  ```bash
  cd backend
  uvicorn app.main:app --reload
  ```
- Detener el servidor:
  `CTRL + C`
- El archivo `main.py` es el punto de entrada principal del proyecto.

---

## 🧠 **Buenas prácticas**

- Ejecutar `git pull` antes de iniciar el día de trabajo.
- Hacer *commits* con mensajes claros.
- Validar el estado de los endpoints en **Swagger UI** o **Postman**.
- Mantener el entorno virtual activo mientras desarrollas.

---

## ⚖️ **Derechos de autor**

© 2024 **CEAPI - Centro de Enseñanza Automovilística Profesional Inteligente**  
Todo el código fuente, estructuras de base de datos y lógica de negocio están **protegidos y reservados** para uso académico interno.  
El desarrollo continúa en proceso y puede sufrir modificaciones estructurales.  
Está prohibida su copia o distribución sin autorización previa de los autores.

---

## ✨ **Autor**

👨‍💻 **Tailor Álvarez** — *Backend Developer*  
[GitHub: TxilorAlvarez](https://github.com/TxilorAlvarez)



---

> ⚙️ Proyecto en construcción 🚧 —  
> Desarrollo activo del Backend con FastAPI y Frontend con React.  
> La siguiente versión incluirá la integración IA, validación con Google Auth y despliegue en servidores en la nube.
```

---
