from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import uuid
from datetime import datetime
import httpx
from app.core.config import settings

router = APIRouter()


class SendMessageRequest(BaseModel):
    conversation_id: Optional[str] = None
    message: str
    user_id: str


class Message(BaseModel):
    id: str
    role: str  # 'user' | 'assistant'
    content: str
    created_at: str


class Conversation(BaseModel):
    id: str
    title: str
    last_message: Optional[str] = None
    created_at: str
    updated_at: str


# In-memory store for demo
_conversations: dict = {}
_messages: dict = {}


@router.post("/send")
async def send_message(req: SendMessageRequest):
    """发送消息给 AI 康养管家"""
    # Create conversation if needed
    conv_id = req.conversation_id
    if not conv_id:
        conv_id = str(uuid.uuid4())
        _conversations[conv_id] = {
            "id": conv_id,
            "user_id": req.user_id,
            "title": req.message[:20] + "..." if len(req.message) > 20 else req.message,
            "created_at": datetime.now().isoformat(),
            "updated_at": datetime.now().isoformat(),
        }
        _messages[conv_id] = []

    # Save user message
    user_msg = {
        "id": str(uuid.uuid4()),
        "role": "user",
        "content": req.message,
        "created_at": datetime.now().isoformat(),
    }
    _messages.setdefault(conv_id, []).append(user_msg)

    # Call Hermes Agent
    ai_response = await _call_hermes_agent(req.message, req.user_id)

    # Save AI response
    ai_msg = {
        "id": str(uuid.uuid4()),
        "role": "assistant",
        "content": ai_response,
        "created_at": datetime.now().isoformat(),
    }
    _messages[conv_id].append(ai_msg)

    # Update conversation
    if conv_id in _conversations:
        _conversations[conv_id]["updated_at"] = datetime.now().isoformat()

    return {
        "conversation_id": conv_id,
        "message": ai_msg,
    }


@router.get("/conversations")
async def get_conversations(user_id: str):
    """获取用户的对话列表"""
    user_convs = [
        c for c in _conversations.values()
        if c.get("user_id") == user_id
    ]
    # Add last message
    for conv in user_convs:
        msgs = _messages.get(conv["id"], [])
        if msgs:
            conv["last_message"] = msgs[-1]["content"][:50]
    return sorted(user_convs, key=lambda x: x["updated_at"], reverse=True)


@router.get("/messages/{conversation_id}")
async def get_messages(conversation_id: str):
    """获取对话消息历史"""
    msgs = _messages.get(conversation_id, [])
    return msgs


async def _call_hermes_agent(message: str, user_id: str) -> str:
    """调用 Hermes Agent 获取 AI 回复"""
    try:
        async with httpx.AsyncClient(timeout=60.0) as client:
            response = await client.post(
                f"{settings.HERMES_AGENT_URL}/hermes/chat",
                json={
                    "message": message,
                    "user_id": user_id,
                    "context": {
                        "system_prompt": (
                            "你是自在谷AI康养管家，由中州自在谷康养项目推出。"
                            "你的职责是为用户提供健康科普、生活方式建议、体检规划辅助、"
                            "康养活动推荐等服务。注意：你不能诊断疾病、不能开药、"
                            "不能承诺防癌治癌延寿。遇到严重健康问题请建议用户就医。"
                            "回答要温暖、专业、适合中老年人阅读。"
                        )
                    }
                }
            )
            if response.status_code == 200:
                data = response.json()
                return data.get("response", "抱歉，我暂时无法回答，请稍后再试。")
    except Exception:
        pass

    # Fallback response when Hermes Agent is not available
    return _get_fallback_response(message)


def _get_fallback_response(message: str) -> str:
    """当 Hermes Agent 不可用时的兜底回复"""
    if "体检" in message:
        return (
            "关于体检，我建议您关注以下几点：\n\n"
            "1️⃣ 50岁以上建议每年做一次全面体检\n"
            "2️⃣ 重点关注：血压、血糖、血脂、心电图、肿瘤标志物\n"
            "3️⃣ 女性加查：乳腺超声、宫颈筛查\n"
            "4️⃣ 男性加查：前列腺PSA\n\n"
            "⚠️ 温馨提示：具体体检方案建议咨询医生，"
            "根据个人健康状况和家族病史定制。\n\n"
            "如果您需要，我可以帮您预约自在谷的健康体检服务。"
        )
    elif "运动" in message or "锻炼" in message:
        return (
            "关于适合中老年人的运动建议：\n\n"
            "1️⃣ 有氧运动：快走、游泳、太极拳，每周3-5次\n"
            "2️⃣ 力量训练：弹力带、轻哑铃，每周2-3次\n"
            "3️⃣ 平衡练习：单脚站立、瑜伽，预防跌倒\n"
            "4️⃣ 柔韧性：拉伸操，每天10分钟\n\n"
            "💡 关键原则：循序渐进，量力而行，贵在坚持。\n\n"
            "⚠️ 如有心脏病、关节问题等，请先咨询医生后再制定运动计划。"
        )
    elif "饮食" in message or "营养" in message or "吃" in message:
        return (
            "关于中老年人饮食建议：\n\n"
            "1️⃣ 优质蛋白：每餐有鸡蛋、鱼、豆制品\n"
            "2️⃣ 钙质摄入：牛奶、豆腐、绿叶蔬菜\n"
            "3️⃣ 膳食纤维：粗粮、蔬菜、水果\n"
            "4️⃣ 控制盐糖：每日盐<6g，少甜食\n"
            "5️⃣ 少量多餐：每餐七八分饱\n\n"
            "💡 特别提醒：60岁后蛋白质需求反而增加，"
            "不要盲目吃素或节食。\n\n"
            "需要我为您制定个性化的饮食计划吗？"
        )
    else:
        return (
            "您好！我是自在谷AI康养管家，很高兴为您服务。\n\n"
            "我可以帮您：\n"
            "• 📋 健康知识科普与解答\n"
            "• 🏥 体检项目规划建议\n"
            "• 🏃 运动与饮食方案\n"
            "• 📅 康养活动预约\n"
            "• 👨‍👩‍👧 家庭健康管理\n\n"
            "请问有什么可以帮您的？"
        )
