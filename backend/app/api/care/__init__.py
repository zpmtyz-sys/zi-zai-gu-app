from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
import uuid

router = APIRouter()


class CareMessage(BaseModel):
    id: str
    content: str
    message_type: str
    status: str
    created_at: str
    read_at: Optional[str] = None


# In-memory store with sample data
_care_messages: dict = {}


def _get_sample_care_messages(user_id: str) -> List[dict]:
    """生成示例关怀消息"""
    if user_id not in _care_messages:
        _care_messages[user_id] = [
            {
                "id": str(uuid.uuid4()),
                "content": (
                    "早上好！今天给您一个实用提醒：50岁以后，很多人只关注血压血糖，"
                    "但容易忽略肌肉量和蛋白质摄入。今天可以留意两件事：每餐有一点优质蛋白，"
                    "比如鸡蛋、鱼、豆制品；晚饭后散步20分钟，不追求强度，贵在稳定。"
                ),
                "message_type": "daily_care",
                "status": "sent",
                "created_at": datetime.now().isoformat(),
                "read_at": None,
            },
            {
                "id": str(uuid.uuid4()),
                "content": (
                    "本周健康提醒：天气转暖，提醒您和家人注意补水。"
                    "每天建议饮水1500-2000ml，少量多次为宜。"
                    "如果觉得白水乏味，可以加几片柠檬或枸杞。"
                ),
                "message_type": "health_tip",
                "status": "sent",
                "created_at": datetime.now().isoformat(),
                "read_at": None,
            },
            {
                "id": str(uuid.uuid4()),
                "content": (
                    "自在谷本周六将举办「骨密度与关节养护」公益讲座，"
                    "邀请三甲医院骨科专家主讲。名额有限，点击预约报名。"
                ),
                "message_type": "activity",
                "status": "sent",
                "created_at": datetime.now().isoformat(),
                "read_at": None,
            },
        ]
    return _care_messages[user_id]


@router.get("/messages")
async def get_care_messages(user_id: str):
    """获取用户的关怀消息列表"""
    messages = _get_sample_care_messages(user_id)
    return messages


@router.put("/messages/{message_id}/read")
async def mark_as_read(user_id: str, message_id: str):
    """标记消息为已读"""
    messages = _care_messages.get(user_id, [])
    for msg in messages:
        if msg["id"] == message_id:
            msg["status"] = "read"
            msg["read_at"] = datetime.now().isoformat()
            return {"message": "已标记为已读"}
    return {"message": "消息不存在"}


@router.get("/unread-count")
async def get_unread_count(user_id: str):
    """获取未读消息数"""
    messages = _get_sample_care_messages(user_id)
    count = sum(1 for m in messages if m["status"] != "read")
    return {"unread_count": count}
