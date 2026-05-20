'use client';

export default function LoadingDots() {
  return (
    <div className="flex items-center gap-1.5 px-4 py-3">
      <div className="w-2.5 h-2.5 bg-primary-400 rounded-full typing-dot" />
      <div className="w-2.5 h-2.5 bg-primary-400 rounded-full typing-dot" />
      <div className="w-2.5 h-2.5 bg-primary-400 rounded-full typing-dot" />
    </div>
  );
}
