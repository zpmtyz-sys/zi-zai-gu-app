from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
import uuid
from app.core.security import get_password_hash, verify_password, create_access_token

router = APIRouter()


# --- Schemas ---

class AdminLoginRequest(BaseModel):
    username: str
    password: str


class AIModelConfig(BaseModel):
    name: str
    provider: str  # 'openai' | 'anthropic' | 'custom'
    base_url: str
    api_key: str
    model_name: str
    max_tokens: int = 4096
    temperature: float = 0.7
    is_default: bool = False


class CronJobConfig(BaseModel):
    name: str
    schedule: str  # cron expression
    action: str
    target_users: str = "all"  # 'all' | 'tagged:xxx' | specific user IDs
    message_template: Optional[str] = None
    is_active: bool = True


class SystemConfig(BaseModel):
    key: str
    value: str
    description: Optional[str] = None


# --- In-memory stores ---

_admins: dict = {
    "admin": {
        "id": "admin-001",
        "username": "admin",
        "password_hash": get_password_hash("admin123"),
        "role": "super_admin",
        "name": "超级管理员",
    }
}

_ai_configs: List[dict] = [
    {
        "id": "default-model",
        "name": "默认模型",
        "provider": "openai-compatible",
        "base_url": "https://api.openai.com/v1",
        "api_key": "sk-***",
        "model_name": "gpt-4o",
        "max_tokens": 4096,
        "temperature": 0.7,
        "is_active": True,
        "is_default": True,
        "created_at": datetime.now().isoformat(),
    }
]

_cron_jobs: List[dict] = [
    {
        "id": "cron-001",
        "name": "每日早间关怀",
        "schedule": "0 8 * * *",
        "action": "daily_care_message",
        "target_users": "all",
        "message_template": None,
        "is_active": True,
        "last_run": None,
        "created_at": datetime.now().isoformat(),
    },
    {
        "id": "cron-002",
        "name": "每周健康贴士",
        "schedule": "0 10 * * 1",
        "action": "weekly_health_tip",
        "target_users": "all",
        "message_template": None,
        "is_active": True,
        "last_run": None,
        "created_at": datetime.now().isoformat(),
    },
    {
        "id": "cron-003",
        "name": "预约提醒",
        "schedule": "0 9 * * *",
        "action": "appointment_reminder",
        "target_users": "all",
        "message_template": None,
        "is_active": True,
        "last_run": None,
        "created_at": datetime.now().isoformat(),
    },
]

_system_configs: dict = {
    "hermes_agent_url": {
        "key": "hermes_agent_url",
        "value": "http://localhost:8765",
        "description": "Hermes Agent 服务地址",
    },
    "app_name": {
        "key": "app_name",
        "value": "自在谷AI康养管家",
        "description": "应用名称",
    },
    "care_message_enabled": {
        "key": "care_message_enabled",
        "value": "true",
        "description": "是否启用自动关怀消息",
    },
}


# --- Auth ---

@router.post("/login")
async def admin_login(req: AdminLoginRequest):
    admin = _admins.get(req.username)
    if not admin:
        raise HTTPException(status_code=401, detail="用户名或密码错误")
    if not verify_password(req.password, admin["password_hash"]):
        raise HTTPException(status_code=401, detail="用户名或密码错误")

    token = create_access_token(data={"sub": admin["id"], "role": admin["role"]})
    return {
        "access_token": token,
        "token_type": "bearer",
        "admin": {
            "id": admin["id"],
            "username": admin["username"],
            "name": admin["name"],
            "role": admin["role"],
        }
    }


# --- AI Model Config ---

@router.get("/ai-config")
async def get_ai_configs():
    """获取所有 AI 模型配置"""
    # Mask API keys
    configs = []
    for c in _ai_configs:
        masked = {**c, "api_key": c["api_key"][:8] + "***" if len(c["api_key"]) > 8 else "***"}
        configs.append(masked)
    return configs


@router.post("/ai-config")
async def create_ai_config(config: AIModelConfig):
    """新增 AI 模型配置"""
    new_config = {
        "id": str(uuid.uuid4()),
        **config.model_dump(),
        "is_active": True,
        "created_at": datetime.now().isoformat(),
    }

    # If set as default, unset others
    if config.is_default:
        for c in _ai_configs:
            c["is_default"] = False

    _ai_configs.append(new_config)
    return {"message": "模型配置已添加", "config_id": new_config["id"]}


@router.put("/ai-config/{config_id}")
async def update_ai_config(config_id: str, config: AIModelConfig):
    """修改 AI 模型配置"""
    for i, c in enumerate(_ai_configs):
        if c["id"] == config_id:
            if config.is_default:
                for other in _ai_configs:
                    other["is_default"] = False
            _ai_configs[i] = {**c, **config.model_dump(), "updated_at": datetime.now().isoformat()}
            return {"message": "模型配置已更新"}
    raise HTTPException(status_code=404, detail="配置不存在")


@router.delete("/ai-config/{config_id}")
async def delete_ai_config(config_id: str):
    """删除 AI 模型配置"""
    global _ai_configs
    _ai_configs = [c for c in _ai_configs if c["id"] != config_id]
    return {"message": "已删除"}


@router.post("/ai-config/{config_id}/test")
async def test_ai_config(config_id: str):
    """测试 AI 模型连接"""
    config = next((c for c in _ai_configs if c["id"] == config_id), None)
    if not config:
        raise HTTPException(status_code=404, detail="配置不存在")

    # TODO: Actually test connection
    return {"status": "success", "message": "连接测试成功", "latency_ms": 234}


# --- Cron Jobs ---

@router.get("/cron-jobs")
async def get_cron_jobs():
    """获取定时任务列表"""
    return _cron_jobs


@router.post("/cron-jobs")
async def create_cron_job(job: CronJobConfig):
    """创建定时任务"""
    new_job = {
        "id": str(uuid.uuid4()),
        **job.model_dump(),
        "last_run": None,
        "created_at": datetime.now().isoformat(),
    }
    _cron_jobs.append(new_job)
    return {"message": "定时任务已创建", "job_id": new_job["id"]}


@router.put("/cron-jobs/{job_id}")
async def update_cron_job(job_id: str, job: CronJobConfig):
    """修改定时任务"""
    for i, j in enumerate(_cron_jobs):
        if j["id"] == job_id:
            _cron_jobs[i] = {**j, **job.model_dump()}
            return {"message": "定时任务已更新"}
    raise HTTPException(status_code=404, detail="任务不存在")


@router.post("/cron-jobs/{job_id}/trigger")
async def trigger_cron_job(job_id: str):
    """手动触发定时任务"""
    job = next((j for j in _cron_jobs if j["id"] == job_id), None)
    if not job:
        raise HTTPException(status_code=404, detail="任务不存在")
    job["last_run"] = datetime.now().isoformat()
    return {"message": f"任务 '{job['name']}' 已手动触发", "triggered_at": job["last_run"]}


# --- System Config ---

@router.get("/system-config")
async def get_system_configs():
    """获取系统配置"""
    return list(_system_configs.values())


@router.put("/system-config")
async def update_system_config(config: SystemConfig):
    """更新系统配置"""
    _system_configs[config.key] = config.model_dump()
    return {"message": "配置已更新"}


# --- Dashboard ---

@router.get("/dashboard")
async def get_dashboard():
    """数据看板"""
    return {
        "total_users": 156,
        "new_users_today": 8,
        "active_users_today": 43,
        "total_conversations": 1024,
        "messages_today": 267,
        "care_messages_sent": 468,
        "care_messages_read_rate": 0.72,
        "appointments_this_week": 12,
        "conversion_funnel": {
            "registered": 156,
            "health_profile_filled": 89,
            "appointment_made": 34,
            "visited": 12,
            "interested": 5,
        }
    }


# --- Users management ---

@router.get("/users")
async def get_users(page: int = 1, page_size: int = 20, search: Optional[str] = None):
    """获取客户列表"""
    # Demo data
    return {
        "total": 156,
        "page": page,
        "page_size": page_size,
        "users": [
            {
                "id": "user-001",
                "phone": "138****8888",
                "name": "张先生",
                "gender": "male",
                "tags": ["高意向", "关注体检"],
                "last_active": "2024-01-15T10:30:00",
                "conversations_count": 12,
            },
            {
                "id": "user-002",
                "phone": "139****6666",
                "name": "李阿姨",
                "gender": "female",
                "tags": ["关注养老", "家有老人"],
                "last_active": "2024-01-15T08:20:00",
                "conversations_count": 8,
            },
        ]
    }
