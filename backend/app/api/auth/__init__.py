from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from typing import Optional
from app.core.security import get_password_hash, verify_password, create_access_token

router = APIRouter()


class RegisterRequest(BaseModel):
    phone: str
    password: str
    name: Optional[str] = None
    gender: Optional[str] = None
    sms_code: Optional[str] = None


class LoginRequest(BaseModel):
    phone: str
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user_id: str
    name: Optional[str] = None


# In-memory store for demo (replace with DB in production)
_users_db: dict = {}
_sms_codes: dict = {}


@router.post("/register", response_model=TokenResponse)
async def register(req: RegisterRequest):
    if req.phone in _users_db:
        raise HTTPException(status_code=400, detail="该手机号已注册")

    import uuid
    user_id = str(uuid.uuid4())
    _users_db[req.phone] = {
        "id": user_id,
        "phone": req.phone,
        "name": req.name or f"用户{req.phone[-4:]}",
        "gender": req.gender,
        "password_hash": get_password_hash(req.password),
        "notification_enabled": True,
        "consent_health_data": False,
        "consent_marketing": False,
    }

    token = create_access_token(data={"sub": user_id, "phone": req.phone})
    return TokenResponse(
        access_token=token,
        user_id=user_id,
        name=_users_db[req.phone]["name"]
    )


@router.post("/login", response_model=TokenResponse)
async def login(req: LoginRequest):
    user = _users_db.get(req.phone)
    if not user:
        raise HTTPException(status_code=401, detail="手机号未注册")
    if not verify_password(req.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="密码错误")

    token = create_access_token(data={"sub": user["id"], "phone": req.phone})
    return TokenResponse(
        access_token=token,
        user_id=user["id"],
        name=user["name"]
    )


@router.post("/sms-code")
async def send_sms_code(phone: str):
    """发送验证码（演示模式固定为 123456）"""
    _sms_codes[phone] = "123456"
    return {"message": "验证码已发送", "demo_code": "123456"}


@router.post("/verify-code")
async def verify_sms_code(phone: str, code: str):
    stored = _sms_codes.get(phone)
    if stored and stored == code:
        return {"verified": True}
    raise HTTPException(status_code=400, detail="验证码错误")
