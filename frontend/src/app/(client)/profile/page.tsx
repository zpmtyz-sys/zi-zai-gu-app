'use client';

import { 
  User, FileText, Users, Calendar, BookMarked, 
  Bell, Shield, Type, Info, LogOut, ChevronRight,
  Phone, Edit3
} from 'lucide-react';
import Link from 'next/link';

const menuSections = [
  {
    items: [
      { icon: FileText, label: '健康档案', href: '/profile/health', badge: '去完善' },
      { icon: Users, label: '家庭成员', href: '/profile/family', badge: null },
      { icon: Calendar, label: '我的预约', href: '/profile/appointments', badge: '2' },
      { icon: BookMarked, label: '收藏文章', href: '/profile/favorites', badge: null },
    ]
  },
  {
    items: [
      { icon: Bell, label: '通知设置', href: '/profile/notifications', badge: null },
      { icon: Shield, label: '隐私与授权', href: '/profile/privacy', badge: null },
      { icon: Type, label: '字体大小', href: '/profile/font-size', badge: null },
      { icon: Info, label: '关于自在谷', href: '/profile/about', badge: null },
    ]
  },
];

export default function ProfilePage() {
  return (
    <div className="page-container">
      {/* Profile Header */}
      <div className="bg-gradient-to-br from-primary-600 to-primary-700 px-6 pt-12 pb-8 rounded-b-[32px]">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center border-2 border-white/30">
            <User size={36} className="text-white" />
          </div>
          <div className="flex-1">
            <h1 className="text-elderly-xl font-bold text-white">张先生</h1>
            <p className="text-primary-100 text-elderly-sm mt-1 flex items-center gap-1">
              <Phone size={14} /> 138****8888
            </p>
          </div>
          <button className="p-3 bg-white/10 rounded-xl">
            <Edit3 size={20} className="text-white" />
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mt-6">
          {[
            { label: '对话次数', value: '28' },
            { label: '健康积分', value: '580' },
            { label: '会员天数', value: '45' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white/10 rounded-xl py-3 text-center">
              <div className="text-xl font-bold text-white">{stat.value}</div>
              <div className="text-xs text-primary-100 mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Menu Sections */}
      <div className="px-5 -mt-4 space-y-4">
        {menuSections.map((section, sIdx) => (
          <div key={sIdx} className="card overflow-hidden p-0">
            {section.items.map((item, iIdx) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`flex items-center gap-4 px-5 py-4 hover:bg-slate-50 transition-colors
                    ${iIdx < section.items.length - 1 ? 'border-b border-slate-50' : ''}`}
                >
                  <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center">
                    <Icon size={20} className="text-primary-600" />
                  </div>
                  <span className="flex-1 text-elderly-base font-medium text-slate-800">
                    {item.label}
                  </span>
                  {item.badge && (
                    <span className="text-xs bg-primary-50 text-primary-600 px-2.5 py-1 rounded-full font-medium">
                      {item.badge}
                    </span>
                  )}
                  <ChevronRight size={18} className="text-slate-300" />
                </Link>
              );
            })}
          </div>
        ))}

        {/* Logout */}
        <button className="w-full card flex items-center justify-center gap-2 text-red-500 font-medium text-elderly-base hover:bg-red-50 transition-colors">
          <LogOut size={20} />
          退出登录
        </button>

        {/* Version */}
        <p className="text-center text-xs text-slate-400 pb-4">
          自在谷AI康养管家 v1.0.0
        </p>
      </div>
    </div>
  );
}
