'use client';

import BottomNav from '@/components/BottomNav';

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50">
      <main className="pb-24">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
