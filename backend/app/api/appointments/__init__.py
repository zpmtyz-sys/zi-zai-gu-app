from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
import uuid

router = APIRouter()


class AppointmentCreate(BaseModel):
    title: str
    type: str  # 'checkup' | 'lecture' | 'visit' | 'consultation'
    scheduled_date: str
    location: Optional[str] = None
    notes: Optional[str] = None


class Appointment(BaseModel):
    id: str
    title: str
    type: str
    scheduled_date: str
    location: Optional[str] = None
    notes: Optional[str] = None
    status: str
    created_at: str


# In-memory store
_appointments: dict = {}


@router.get("")
async def get_appointments(user_id: str):
    """获取用户的预约列表"""
    appts = _appointments.get(user_id, [])
    return appts


@router.post("")
async def create_appointment(user_id: str, appt: AppointmentCreate):
    """创建新预约"""
    appointment = {
        "id": str(uuid.uuid4()),
        "title": appt.title,
        "type": appt.type,
        "scheduled_date": appt.scheduled_date,
        "location": appt.location or "自在谷健康中心",
        "notes": appt.notes,
        "status": "confirmed",
        "created_at": datetime.now().isoformat(),
    }
    _appointments.setdefault(user_id, []).append(appointment)
    return {"message": "预约成功", "appointment": appointment}


@router.put("/{appointment_id}/cancel")
async def cancel_appointment(user_id: str, appointment_id: str):
    """取消预约"""
    appts = _appointments.get(user_id, [])
    for appt in appts:
        if appt["id"] == appointment_id:
            appt["status"] = "cancelled"
            return {"message": "预约已取消"}
    return {"message": "预约不存在"}
