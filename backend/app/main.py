from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.api import auth, chat, health, admin, care, appointments

app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description="中州自在谷 AI 康养管家后端服务"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(auth.router, prefix="/api/auth", tags=["认证"])
app.include_router(chat.router, prefix="/api/chat", tags=["AI对话"])
app.include_router(health.router, prefix="/api/health", tags=["健康档案"])
app.include_router(care.router, prefix="/api/care", tags=["关怀消息"])
app.include_router(appointments.router, prefix="/api/appointments", tags=["预约"])
app.include_router(admin.router, prefix="/api/admin", tags=["管理后台"])


@app.get("/")
async def root():
    return {
        "name": settings.APP_NAME,
        "version": settings.APP_VERSION,
        "status": "running"
    }


@app.get("/api/health-check")
async def health_check():
    return {"status": "ok"}
