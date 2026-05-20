'use client';

import Link from 'next/link';
import { 
  MessageCircle, Calendar, BookOpen, Sun, 
  Stethoscope, Activity, ChevronRight, Sparkles 
} from 'lucide-react';

export default function HomePage() {
  return (
    <div className="page-container">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary-600 to-primary-700 text-white px-6 pt-12 pb-8 rounded-b-[32px]">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-elderly-xl font-bold">早上好，张先生</h1>
            <p className="text-primary-100 text-elderly-sm mt-1">
              ☀️ 今天 26°C 晴 · 适宜散步
            </p>
          </div>
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
            <Sun size={24} className="text-gold-400" />
          </div>
        </div>

        {/* AI Entry Card */}
        <Link href="/chat" className="block">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Sparkles size={20} className="text-gold-400" />
              </div>
              <div>
                <h2 className="font-bold text-elderly-base">AI 康养管家</h2>
                <p className="text-primary-100 text-sm">随时为您解答健康疑问</p>
              </div>
            </div>
            <div className="flex items-center justify-between mt-2">
              <span className="text-primary-100 text-elderly-sm">
                &ldquo;今天有什么健康建议？&rdquo;
              </span>
              <div className="bg-white text-primary-700 px-4 py-2 rounded-full text-sm font-medium">
                开始对话 →
              </div>
            </div>
          </div>
        </Link>
      </div>

      {/* Content */}
      <div className="px-5 -mt-4 space-y-5">
        {/* Today's Care Message */}
        <div className="card">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-gold-500/10 rounded-lg flex items-center justify-center">
              <MessageCircle size={18} className="text-gold-600" />
            </div>
            <h3 className="text-elderly-lg font-bold text-slate-800">今日关怀</h3>
          </div>
          <p className="text-elderly-base text-slate-600 leading-relaxed">
            今天给您一个实用提醒：50岁以后，很多人只关注血压血糖，但容易忽略肌肉量和蛋白质摄入。
            每餐有一点优质蛋白，比如鸡蛋、鱼、豆制品...
          </p>
          <Link href="/messages" className="inline-flex items-center gap-1 text-primary-600 font-medium mt-3 text-elderly-sm">
            查看详情 <ChevronRight size={16} />
          </Link>
        </div>

        {/* Quick Services */}
        <div>
          <h3 className="text-elderly-lg font-bold text-slate-800 mb-3 px-1">快捷服务</h3>
          <div className="grid grid-cols-4 gap-3">
            {[
              { icon: Stethoscope, label: '体检预约', color: 'bg-blue-50 text-blue-600' },
              { icon: Activity, label: '健康评估', color: 'bg-green-50 text-green-600' },
              { icon: Calendar, label: '康养讲座', color: 'bg-purple-50 text-purple-600' },
              { icon: BookOpen, label: '康养资讯', color: 'bg-orange-50 text-orange-600' },
            ].map((item) => (
              <Link 
                key={item.label} 
                href="/services"
                className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-white shadow-sm hover:shadow-card transition-shadow"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.color}`}>
                  <item.icon size={24} />
                </div>
                <span className="text-sm font-medium text-slate-700">{item.label}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Health Articles */}
        <div>
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="text-elderly-lg font-bold text-slate-800">康养资讯</h3>
            <Link href="/services" className="text-primary-600 text-sm font-medium">
              更多 →
            </Link>
          </div>
          <div className="space-y-3">
            {[
              {
                title: '中老年人春季养生：这5个习惯要坚持',
                category: '养生',
                time: '2小时前',
              },
              {
                title: '50岁后体检项目怎么选？医生建议收藏',
                category: '体检',
                time: '5小时前',
              },
              {
                title: '散步也有大学问：正确姿势保护膝盖',
                category: '运动',
                time: '昨天',
              },
            ].map((article) => (
              <div key={article.title} className="card flex gap-4 items-center">
                <div className="flex-1">
                  <h4 className="text-elderly-base font-medium text-slate-800 line-clamp-2">
                    {article.title}
                  </h4>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs bg-primary-50 text-primary-700 px-2 py-0.5 rounded-full">
                      {article.category}
                    </span>
                    <span className="text-xs text-slate-400">{article.time}</span>
                  </div>
                </div>
                <div className="w-20 h-16 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl flex-shrink-0" />
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Events */}
        <div>
          <h3 className="text-elderly-lg font-bold text-slate-800 mb-3 px-1">近期活动</h3>
          <div className="space-y-3">
            {[
              { date: '5/25', title: '康养讲座：骨密度与关节养护', tag: '免费' },
              { date: '6/01', title: '免费POCT血液检测体验', tag: '名额有限' },
              { date: '6/08', title: '自在谷康养生活体验日', tag: '预约中' },
            ].map((event) => (
              <div key={event.title} className="card flex items-center gap-4">
                <div className="w-14 h-14 bg-primary-50 rounded-xl flex flex-col items-center justify-center flex-shrink-0">
                  <span className="text-xs text-primary-600 font-medium">
                    {event.date.split('/')[0]}月
                  </span>
                  <span className="text-lg font-bold text-primary-700">
                    {event.date.split('/')[1]}
                  </span>
                </div>
                <div className="flex-1">
                  <h4 className="text-elderly-base font-medium text-slate-800">
                    {event.title}
                  </h4>
                  <span className="inline-block mt-1 text-xs bg-gold-500/10 text-gold-600 px-2 py-0.5 rounded-full font-medium">
                    {event.tag}
                  </span>
                </div>
                <ChevronRight size={20} className="text-slate-300" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
