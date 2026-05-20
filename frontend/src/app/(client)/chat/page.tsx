'use client';

import { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Send, Mic, Plus, Sparkles } from 'lucide-react';
import Link from 'next/link';
import LoadingDots from '@/components/LoadingDots';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const quickQuestions = [
  '父母体检该查什么？',
  '高血压日常注意事项',
  '适合老年人的运动',
  '如何改善睡眠质量',
  '康养活动有哪些？',
];

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: '您好！我是自在谷AI康养管家，很高兴为您服务。\n\n我可以帮您：\n• 📋 健康知识科普与解答\n• 🏥 体检项目规划建议\n• 🏃 运动与饮食方案\n• 📅 康养活动预约\n• 👨‍👩‍👧 家庭健康管理\n\n请问有什么可以帮您的？',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: messageText,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      const aiResponse = getAIResponse(messageText);
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: aiResponse,
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsLoading(false);
    }, 1500);
  };

  const getAIResponse = (message: string): string => {
    if (message.includes('体检')) {
      return '关于体检，我建议您关注以下几点：\n\n1️⃣ 50岁以上建议每年做一次全面体检\n2️⃣ 重点关注：血压、血糖、血脂、心电图、肿瘤标志物\n3️⃣ 女性加查：乳腺超声、宫颈筛查\n4️⃣ 男性加查：前列腺PSA\n\n⚠️ 温馨提示：具体体检方案建议咨询医生，根据个人健康状况和家族病史定制。\n\n如果您需要，我可以帮您预约自在谷的健康体检服务。';
    }
    if (message.includes('运动') || message.includes('锻炼')) {
      return '关于适合中老年人的运动建议：\n\n1️⃣ 有氧运动：快走、游泳、太极拳，每周3-5次\n2️⃣ 力量训练：弹力带、轻哑铃，每周2-3次\n3️⃣ 平衡练习：单脚站立、瑜伽，预防跌倒\n4️⃣ 柔韧性：拉伸操，每天10分钟\n\n💡 关键原则：循序渐进，量力而行，贵在坚持。\n\n⚠️ 如有心脏病、关节问题等，请先咨询医生后再制定运动计划。';
    }
    if (message.includes('血压') || message.includes('高血压')) {
      return '高血压日常管理建议：\n\n1️⃣ 监测血压：每天固定时间测量，记录数据\n2️⃣ 低盐饮食：每日食盐<6g，少吃腌制食品\n3️⃣ 规律运动：每天30分钟中等强度活动\n4️⃣ 控制体重：BMI保持在18.5-24之间\n5️⃣ 戒烟限酒：烟酒会升高血压\n6️⃣ 按时服药：遵医嘱，不可自行停药\n7️⃣ 心态平和：避免情绪激动\n\n⚠️ 如血压持续>180/120mmHg，请立即就医。\n\n需要我帮您预约血压专项检查吗？';
    }
    if (message.includes('睡眠')) {
      return '改善睡眠质量的建议：\n\n1️⃣ 规律作息：固定时间上床、起床\n2️⃣ 睡前1小时：避免看手机、喝咖啡茶\n3️⃣ 卧室环境：保持安静、黑暗、凉爽\n4️⃣ 白天活动：适量运动，但睡前3小时内避免剧烈运动\n5️⃣ 放松技巧：深呼吸、温水泡脚、轻音乐\n\n💡 如果持续失眠超过2周，建议到医院睡眠科就诊。\n\n自在谷康养中心有专业的睡眠健康管理服务，需要了解吗？';
    }
    if (message.includes('活动') || message.includes('讲座')) {
      return '近期康养活动安排：\n\n📅 5月25日（周六）\n「骨密度与关节养护」公益讲座\n主讲：三甲医院骨科专家\n地点：自在谷健康中心\n\n📅 6月1日（周六）\n免费POCT血液检测体验\n项目：血糖、血脂、肝肾功能快速筛查\n\n📅 6月8日（周六）\n自在谷康养生活体验日\n内容：园区参观+健康午餐+太极体验\n\n所有活动免费参加，名额有限。需要我帮您预约报名吗？';
    }
    return '感谢您的提问！我来为您解答。\n\n作为您的AI康养管家，我建议您保持以下健康习惯：\n\n• 均衡饮食，每餐包含优质蛋白\n• 每天适量运动30分钟\n• 保证充足睡眠7-8小时\n• 定期体检，关注身体变化\n• 保持积极乐观的心态\n\n如果您有具体的健康问题，请详细描述，我会给您更有针对性的建议。\n\n⚠️ 提醒：AI建议仅供参考，如身体不适请及时就医。';
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-100 px-4 py-4 flex items-center gap-3 sticky top-0 z-10">
        <Link href="/" className="p-2 -ml-2 rounded-xl hover:bg-slate-50">
          <ArrowLeft size={22} className="text-slate-600" />
        </Link>
        <div className="flex items-center gap-2 flex-1">
          <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center">
            <Sparkles size={18} className="text-white" />
          </div>
          <div>
            <h1 className="font-bold text-elderly-base text-slate-800">AI 康养管家</h1>
            <p className="text-xs text-green-500">● 在线</p>
          </div>
        </div>
        <button className="p-2 rounded-xl hover:bg-slate-50" title="新对话">
          <Plus size={22} className="text-slate-500" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 no-scrollbar">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.role === 'assistant' && (
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center mr-2 mt-1 flex-shrink-0">
                <Sparkles size={14} className="text-white" />
              </div>
            )}
            <div
              className={
                msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'
              }
            >
              <p className="whitespace-pre-wrap">{msg.content}</p>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center mr-2 mt-1 flex-shrink-0">
              <Sparkles size={14} className="text-white" />
            </div>
            <div className="chat-bubble-ai">
              <LoadingDots />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Questions */}
      {messages.length <= 1 && (
        <div className="px-4 pb-2">
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
            {quickQuestions.map((q) => (
              <button
                key={q}
                onClick={() => sendMessage(q)}
                className="whitespace-nowrap bg-white border border-primary-200 text-primary-700 
                         px-4 py-2.5 rounded-full text-sm font-medium shadow-sm
                         hover:bg-primary-50 transition-colors flex-shrink-0"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="bg-white border-t border-slate-100 px-4 py-3 pb-safe">
        <div className="flex items-end gap-2">
          <div className="flex-1 bg-slate-50 rounded-2xl border border-slate-200 px-4 py-3 focus-within:border-primary-400 focus-within:ring-2 focus-within:ring-primary-100 transition-all">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              placeholder="输入您想问的..."
              rows={1}
              className="w-full bg-transparent text-elderly-base text-slate-800 placeholder:text-slate-400 resize-none outline-none max-h-32"
              style={{ minHeight: '24px' }}
            />
          </div>
          <button
            className="p-3 rounded-xl bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors"
            title="语音输入"
          >
            <Mic size={22} />
          </button>
          <button
            onClick={() => sendMessage()}
            disabled={!input.trim() || isLoading}
            className="p-3 rounded-xl bg-primary-600 text-white disabled:bg-slate-200 disabled:text-slate-400 
                     hover:bg-primary-700 transition-colors shadow-float disabled:shadow-none"
          >
            <Send size={22} />
          </button>
        </div>
      </div>
    </div>
  );
}
