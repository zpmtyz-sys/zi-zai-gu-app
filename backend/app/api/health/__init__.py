from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional

router = APIRouter()


class HealthProfile(BaseModel):
    height: Optional[float] = None
    weight: Optional[float] = None
    blood_type: Optional[str] = None
    chronic_diseases: List[str] = []
    allergies: List[str] = []
    medications: List[str] = []
    family_medical_history: Optional[str] = None
    lifestyle_notes: Optional[str] = None
    last_checkup_date: Optional[str] = None


class FamilyMember(BaseModel):
    id: Optional[str] = None
    name: str
    relationship: str
    age: Optional[int] = None
    health_concerns: List[str] = []


# In-memory store
_health_profiles: dict = {}
_family_members: dict = {}


@router.get("/profile")
async def get_health_profile(user_id: str):
    """获取用户健康档案"""
    profile = _health_profiles.get(user_id, {})
    return profile


@router.put("/profile")
async def update_health_profile(user_id: str, profile: HealthProfile):
    """更新用户健康档案"""
    _health_profiles[user_id] = profile.model_dump()
    return {"message": "健康档案已更新", "profile": _health_profiles[user_id]}


@router.get("/family")
async def get_family_members(user_id: str):
    """获取家庭成员列表"""
    members = _family_members.get(user_id, [])
    return members


@router.post("/family")
async def add_family_member(user_id: str, member: FamilyMember):
    """添加家庭成员"""
    import uuid
    member_data = member.model_dump()
    member_data["id"] = str(uuid.uuid4())
    _family_members.setdefault(user_id, []).append(member_data)
    return {"message": "家庭成员已添加", "member": member_data}


@router.delete("/family/{member_id}")
async def remove_family_member(user_id: str, member_id: str):
    """删除家庭成员"""
    members = _family_members.get(user_id, [])
    _family_members[user_id] = [m for m in members if m.get("id") != member_id]
    return {"message": "已删除"}
