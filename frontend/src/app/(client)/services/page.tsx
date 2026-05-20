'use client';

import { 
  Stethoscope, Activity, Calendar, FlaskConical, 
  Dna, Brain, Heart, ChevronRight, MapPin, Clock 
} from 'lucide-react';

const services = [
  {
    icon: Stethoscope,
    title: '体检预约',
    desc: '全面健康体检、专项筛查',
    color: 'bg-blue-50 text-blue-600',
    badge: '热门',
  },
  {
    icon: Activity,
    title: '健康评估',
    desc: 'AI智能健康风险评估',
    color: 'bg-green-50 text-green-600',
    badge: '免费',
  },
  {
    icon: Calendar,
    title: '康养讲座',
    desc: '名医主讲，每周更新',
    color: 'bg-purple-50 text-purple-600',
    badge: null,
  },
  {
    icon: FlaskConical,
    title: 'POCT快检',
    desc: '即时血液检测，15分钟出结果',
    color: 'bg-orange-50 text-orange-600',
    badge: '新',
  },
  {
    icon: Dna,
    title: '基因检测',
    desc: '遗传风险、药物代谢分析',
    color: 'bg-pink-50 text-pink-600',
    badge: null,
  },
  {
    icon: Brain,
    title: '认知评估',
    desc: '早期认知功能筛查',
    color: 'bg-indigo-50 text-indigo-600',
    badge: null,
  },
  {
    icon: Heart,
    title: '到访预约',
    desc: '参观自在谷康养社区',
    color: 'bg-red-50 text-red-600',
    badge: '推荐',
  },
  {
    icon: MapPin,
    title: '康养体验',
    desc: '一日康养生活体验',
    color: 'bg-teal-50 text-teal-600',
    badge: null,
  },
];

const upcomingEvents = [
  {
    date: '5月25日',
    weekday: '周六',
    time: '9:30-11:30',
    title: '骨密度与关节养护讲座',
    speaker: '王主任 | 三甲医院骨科',
    spots: 12,
  },
  {
    date: '6月1日',
    weekday: '周六',
    time: '8:30-12:00',
    title: '免费POCT血液快检',
    speaker: '自在谷健康中心',
    spots: 28,
  },
  {
    date: '6月8日',
    weekday: '周六',
    time: '9:00-16:00',
    title: '康养生活体验日',
    speaker: '含园区参观+健康午餐+太极',
    spots: 8,
  },
];

export default function ServicesPage() {
  return (
    <div className="page-container">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 border-b border-slate-100">
        <h1 className="text-elderly-2xl font-bold text-slate-800">康养服务</h1>
        <p className="text-elderly-sm text-slate-500 mt-1">专业医疗团队支持的全方位健康服务</p>
      </div>

      <div className="px-5 py-5 space-y-6">
        {/* Service Grid */}
        <div>
          <h2 className="text-elderly-lg font-bold text-slate-800 mb-3">服务项目</h2>
          <div className="grid grid-cols-2 gap-3">
            {services.map((service) => (
              <button
                key={service.title}
                className="card flex flex-col items-start gap-3 text-left relative overflow-hidden hover:shadow-md transition-shadow"
              >
                {service.badge && (
                  <span className="absolute top-3 right-3 text-xs bg-gold-500/10 text-gold-600 px-2 py-0.5 rounded-full font-medium">
                    {service.badge}
                  </span>
                )}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${service.color}`}>
                  <service.icon size={24} />
                </div>
                <div>
                  <h3 className="text-elderly-base font-bold text-slate-800">{service.title}</h3>
                  <p className="text-sm text-slate-500 mt-0.5">{service.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Upcoming Events */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-elderly-lg font-bold text-slate-800">近期活动</h2>
            <span className="text-sm text-primary-600 font-medium">查看全部</span>
          </div>
          <div className="space-y-3">
            {upcomingEvents.map((event) => (
              <div key={event.title} className="card">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-primary-50 rounded-xl flex flex-col items-center justify-center flex-shrink-0">
                    <span className="text-xs text-primary-600 font-medium">{event.date.slice(0, 4)}</span>
                    <span className="text-lg font-bold text-primary-700">{event.date.slice(4)}</span>
                    <span className="text-xs text-primary-500">{event.weekday}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-elderly-base font-bold text-slate-800 truncate">
                      {event.title}
                    </h3>
                    <p className="text-sm text-slate-500 mt-1">{event.speaker}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="flex items-center gap-1 text-xs text-slate-400">
                        <Clock size={12} /> {event.time}
                      </span>
                      <span className="text-xs text-gold-600 font-medium">
                        仅剩 {event.spots} 个名额
                      </span>
                    </div>
                  </div>
                  <ChevronRight size={20} className="text-slate-300 mt-5" />
                </div>
                <button className="w-full mt-4 py-3 bg-primary-50 text-primary-700 rounded-xl font-medium text-sm hover:bg-primary-100 transition-colors">
                  立即预约
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
