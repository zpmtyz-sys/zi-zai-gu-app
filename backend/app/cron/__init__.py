"""
Cron 定时任务模块
负责自动关怀消息生成、预约提醒、运营任务
"""
from apscheduler.schedulers.asyncio import AsyncIOScheduler
from datetime import datetime
import httpx
from app.core.config import settings

scheduler = AsyncIOScheduler()


async def daily_care_message_job():
    """每日早间关怀 - 为所有启用通知的用户生成个性化关怀消息"""
    print(f"[{datetime.now()}] 执行每日关怀任务...")
    try:
        async with httpx.AsyncClient(timeout=30.0) as client:
            response = await client.post(
                f"{settings.HERMES_AGENT_URL}/hermes/generate-care",
                json={
                    "action": "daily_care",
                    "target": "all_active_users",
                }
            )
            if response.status_code == 200:
                print(f"[Cron] 每日关怀消息已生成")
    except Exception as e:
        print(f"[Cron] 每日关怀任务失败: {e}")


async def weekly_health_tip_job():
    """每周健康贴士"""
    print(f"[{datetime.now()}] 执行每周健康贴士任务...")
    try:
        async with httpx.AsyncClient(timeout=30.0) as client:
            await client.post(
                f"{settings.HERMES_AGENT_URL}/hermes/generate-care",
                json={
                    "action": "weekly_tip",
                    "target": "all_active_users",
                }
            )
    except Exception as e:
        print(f"[Cron] 每周贴士任务失败: {e}")


async def appointment_reminder_job():
    """预约提醒 - 检查明天有预约的用户并发送提醒"""
    print(f"[{datetime.now()}] 执行预约提醒任务...")
    # TODO: Query appointments for tomorrow and send reminders


def start_scheduler():
    """启动定时任务调度器"""
    scheduler.add_job(daily_care_message_job, 'cron', hour=8, minute=0, id='daily_care')
    scheduler.add_job(weekly_health_tip_job, 'cron', day_of_week='mon', hour=10, minute=0, id='weekly_tip')
    scheduler.add_job(appointment_reminder_job, 'cron', hour=9, minute=0, id='appointment_reminder')
    scheduler.start()
    print("[Cron] 定时任务调度器已启动")


def stop_scheduler():
    """停止定时任务调度器"""
    scheduler.shutdown()
    print("[Cron] 定时任务调度器已停止")
