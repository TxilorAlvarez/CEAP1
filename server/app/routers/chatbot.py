# app/routers/chatbot.py

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import Optional
from datetime import datetime
import os

from app.database import get_db
from app import models, schemas

router = APIRouter(prefix="/chatbot", tags=["Chatbot"])


# ==========================================================
# 🔧 Función auxiliar: llamada a la IA
# ==========================================================
def generar_respuesta_ia(mensaje_usuario: str, contexto: str = "") -> str:
    """
    🔌 Aquí conectas tu proveedor real de IA (OpenAI, Azure, etc.)
    Por ahora envía un texto placeholder funcional.
    """

    # EJEMPLO de cómo sería con OpenAI:
    #
    # from openai import OpenAI
    # client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
    #
    # system_prompt = f"""
    # Eres un asistente virtual de una academia de conducción en Colombia.
    # Atiendes a clientes, alumnos, instructores, asesores y administradores.
    # Debes:
    # - Explicar cursos de motos, carros, empresariales.
    # - Guiar precios, requisitos, horarios, horas teóricas/prácticas.
    # - Agendar citas con asesores.
    # - Ser amable, preciso y profesional.
    #
    # CONTEXTO:
    # {contexto}
    # """
    #
    # completion = client.chat.completions.create(
    #     model="gpt-4o-mini",
    #     messages=[
    #         {"role": "system", "content": system_prompt},
    #         {"role": "user", "content": mensaje_usuario},
    #     ],
    # )
    #
    # return completion.choices[0].message.content.strip()

    return (
        "Hola 👋 Soy tu asistente virtual de la academia de conducción. "
        "Puedo orientarte sobre cursos de carro, moto, precios, requisitos, horarios "
        "o ayudarte a agendar una cita con un asesor. ¿Qué necesitas hoy?"
    )


# ==========================================================
# 💬 Chat desde el widget web
# ==========================================================
@router.post("/mensaje", response_model=schemas.ChatMessageResponse)
def enviar_mensaje_chatbot(
    payload: schemas.ChatMessageCreate,
    db: Session = Depends(get_db),
):
    """
    Endpoint principal del chatbot en la web.
    Funciona así:
    - Si no envían session_id → crea sesión.
    - Guarda mensaje del usuario.
    - Construye contexto.
    - Llama a la IA.
    - Guarda respuesta del bot.
    - Devuelve session_id + respuesta.
    """

    # 1. Buscar o crear sesión
    sesion: Optional[models.ChatSession] = None

    if payload.session_id:
        sesion = (
            db.query(models.ChatSession)
            .filter(models.ChatSession.id == payload.session_id)
            .first()
        )

        if not sesion:
            raise HTTPException(status_code=404, detail="Sesión no encontrada")

    else:
        sesion = models.ChatSession(
            canal=payload.canal,
            nombre=payload.nombre,
            rol=payload.rol or "visitante",
            telefono=payload.telefono,
            estado="abierta",
        )
        db.add(sesion)
        db.flush()

    # 2. Guardar mensaje del usuario
    msg_user = models.ChatMessage(
        session_id=sesion.id,
        remitente="usuario",
        contenido=payload.contenido,
    )
    db.add(msg_user)

    # 3. Construir historial de contexto
    historial = (
        db.query(models.ChatMessage)
        .filter(models.ChatMessage.session_id == sesion.id)
        .order_by(models.ChatMessage.created_at.asc())
        .limit(10)
        .all()
    )

    contexto = ""
    for m in historial:
        rol = "Usuario" if m.remitente == "usuario" else "Bot"
        contexto += f"{rol}: {m.contenido}\n"

    # 4. Llamar a la IA
    respuesta_texto = generar_respuesta_ia(payload.contenido, contexto=contexto)

    # 5. Guardar mensaje del bot
    msg_bot = models.ChatMessage(
        session_id=sesion.id,
        remitente="bot",
        contenido=respuesta_texto,
    )
    db.add(msg_bot)

    sesion.updated_at = datetime.utcnow()
    db.commit()

    return schemas.ChatMessageResponse(
        session_id=sesion.id,
        respuesta=respuesta_texto,
        created_at=msg_bot.created_at,
    )


# ==========================================================
# 🔁 Webhook WhatsApp
# ==========================================================
@router.post("/whatsapp/webhook")
def whatsapp_webhook(payload: dict, db: Session = Depends(get_db)):
    """
    Webhook para WhatsApp (Twilio, 360Dialog, Meta Cloud API, etc.)
    No responde al usuario directamente → solo procesa.
    """

    # Debes parsear según tu proveedor real.
    # >>> Ejemplo genérico: <<<
    #
    # telefono = payload["from"]
    # texto = payload["message"]
    #

    # Por ahora lo dejamos como base funcional.
    print("📩 Webhook WhatsApp recibido:", payload)

    return {"status": "ok"}
