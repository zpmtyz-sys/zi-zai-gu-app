'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, MessageCircle, Heart, Bell, User } from 'lucide-react';
import { clsx } from 'clsx';

const navItems = [
  { href: '/', icon: Home, label: '首页' },
  { href: '/chat', icon: MessageCircle, label: '管家' },
  { href: '/services', icon: Heart, label: '服务' },
  { href: '/messages', icon: Bell, label: '消息' },
  { href: '/profile', icon: User, label: '我的' },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="nav-bottom">
      {navItems.map((item) => {
        const isActive = pathname === item.href || 
          (item.href !== '/' && pathname?.startsWith(item.href));
        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={clsx(
              'flex flex-col items-center gap-1 py-2 px-4 rounded-xl transition-all duration-200',
              isActive
                ? 'text-primary-600'
                : 'text-slate-400 hover:text-slate-600'
            )}
          >
            <div className={clsx(
              'p-1.5 rounded-xl transition-all duration-200',
              isActive && 'bg-primary-50'
            )}>
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            </div>
            <span className={clsx(
              'text-xs font-medium',
              isActive && 'text-primary-700'
            )}>
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
