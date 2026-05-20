'use client';

import { Bell, MessageCircle, Calendar, Heart, ChevronRight } from 'lucide-react';
import { clsx } from 'clsx';

const messages = [
  {
    id: '1',
    type: 'daily_care',
    icon: Heart,
    iconColor: 'bg-gold-500/10 text-gold-600',
    title: '每日关怀',
    content: '早上好！今天给您一个实用提醒：50岁以后，很多人只关注血压血糖，但容易忽略肌肉量和蛋白质摄入。今天可以留意两件事：每餐有一点优质蛋白，比如鸡蛋、鱼、豆制品；晚饭后散步20分钟，不追求强度，贵在稳定。',
    time: '今天 08:00',
    isRead: false,
  },
  {
    id: '2',
    type: 'health_tip',
    icon: MessageCircle,
    iconColor: 'bg-green-50 text-green-600',
    title: '健康贴士',
    content: '本周健康提醒：天气转暖，提醒您和家人注意补水。每天建议饮水1500-2000ml，少量多次为宜。如果觉得白水乏味，可以加几片柠檬或枸杞。',
    time: '昨天 10:00',
    isRead: false,
  },
  {
    id: '3',
    type: 'activity',
    icon: Calendar,
    iconColor: 'bg-purple-50 text-purple-600',
    title: '活动通知',
    content: '自在谷本周六将举办「骨密度与关节养护」公益讲座，邀请三甲医院骨科专家主讲。名额有限，点击预约报名。',
    time: '前天 15:00',
    isRead: true,
  },
  {
    id: '4',
    type: 'reminder',
    icon: Bell,
    iconColor: 'bg-blue-50 text-blue-600',
    title: '预约提醒',
    content: '温馨提醒：您预约的6月1日POCT血液快检将在3天后进行。请当天空腹前来，携带身份证。地点：自在谷健康中心一层。',
    time: '3天前',
    isRead: true,
  },
  {
    id: '5',
    type: 'daily_care',
    icon: Heart,
    iconColor: 'bg-gold-500/10 text-gold-600',
    title: '每日关怀',
    content: '张先生，今天给叔叔阿姨一个睡眠小建议：晚上9点后尽量减少看手机，可以试试泡脚15分钟+听轻音乐，帮助大脑放松入眠。',
    time: '4天前',
    isRead: true,
  },
];

export default function MessagesPage() {
  return (
    <div className="page-container">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 border-b border-slate-100">
        <div className="flex items-center justify-between">
          <h1 className="text-elderly-2xl font-bold text-slate-800">消息中心</h1>
          <button className="text-sm text-primary-600 font-medium">全部已读</button>
        </div>
        <p className="text-elderly-sm text-slate-500 mt-1">AI管家为您发送的关怀与提醒</p>
      </div>

      {/* Message Tabs */}
      <div className="px-5 py-4">
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {['全部', '每日关怀', '健康贴士', '活动通知', '预约提醒'].map((tab, i) => (
            <button
              key={tab}
              className={clsx(
                'whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors',
                i === 0
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-primary-300'
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Messages List */}
      <div className="px-5 space-y-3">
        {messages.map((msg) => {
          const Icon = msg.icon;
          return (
            <div
              key={msg.id}
              className={clsx(
                'card relative',
                !msg.isRead && 'border-l-4 border-l-primary-500'
              )}
            >
              {!msg.isRead && (
                <div className="absolute top-4 right-4 w-2.5 h-2.5 bg-primary-500 rounded-full" />
              )}
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${msg.iconColor}`}>
                  <Icon size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className={clsx(
                      'text-elderly-base font-bold',
                      msg.isRead ? 'text-slate-600' : 'text-slate-800'
                    )}>
                      {msg.title}
                    </h3>
                    <span className="text-xs text-slate-400">{msg.time}</span>
                  </div>
                  <p className={clsx(
                    'mt-2 text-elderly-sm leading-relaxed line-clamp-3',
                    msg.isRead ? 'text-slate-400' : 'text-slate-600'
                  )}>
                    {msg.content}
                  </p>
                  {msg.type === 'activity' && (
                    <button className="mt-3 inline-flex items-center gap-1 text-sm text-primary-600 font-medium">
                      立即预约 <ChevronRight size={14} />
                    </button>
                  )}
                  {msg.type === 'daily_care' && (
                    <button className="mt-3 inline-flex items-center gap-1 text-sm text-primary-600 font-medium">
                      问问AI管家 <ChevronRight size={14} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
