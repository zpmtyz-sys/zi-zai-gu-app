'use client';

import { useState } from 'react';
import { Phone, Lock, User, Eye, EyeOff, Shield, ChevronRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

type Step = 'phone' | 'verify' | 'consent';

export default function AuthPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>('phone');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [consents, setConsents] = useState({
    basic: true,
    health: false,
    activity: false,
    care: false,
  });

  const handleSubmit = () => {
    if (isLogin) {
      // Login
      router.push('/');
    } else {
      if (step === 'phone') {
        setStep('verify');
      } else if (step === 'verify') {
        setStep('consent');
      } else {
        router.push('/');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-50 to-white flex flex-col">
      {/* Logo Section */}
      <div className="flex flex-col items-center pt-16 pb-8 px-6">
        <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center shadow-float mb-4">
          <span className="text-3xl text-white font-bold">谷</span>
        </div>
        <h1 className="text-elderly-2xl font-bold text-slate-800">自在谷AI康养管家</h1>
        <p className="text-elderly-sm text-slate-500 mt-2">每个家庭身边的健康守护者</p>
      </div>

      {/* Form Section */}
      <div className="flex-1 px-6">
        {step === 'phone' && (
          <div className="space-y-4">
            <h2 className="text-elderly-xl font-bold text-slate-800 mb-6">
              {isLogin ? '欢迎回来' : '创建账号'}
            </h2>

            {!isLogin && (
              <div className="relative">
                <User size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="您的姓名"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input-field pl-12"
                />
              </div>
            )}

            <div className="relative">
              <Phone size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="tel"
                placeholder="手机号码"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="input-field pl-12"
                maxLength={11}
              />
            </div>

            <div className="relative">
              <Lock size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="设置密码"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field pl-12 pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <button
              onClick={handleSubmit}
              disabled={!phone || !password}
              className="btn-primary w-full mt-6 disabled:opacity-50"
            >
              {isLogin ? '登录' : '下一步'}
            </button>

            <div className="text-center mt-4">
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-primary-600 font-medium text-elderly-sm"
              >
                {isLogin ? '没有账号？立即注册' : '已有账号？立即登录'}
              </button>
            </div>

            {/* Agreement */}
            <p className="text-center text-xs text-slate-400 mt-6">
              登录即表示同意
              <span className="text-primary-600"> 《用户协议》</span>和
              <span className="text-primary-600"> 《隐私政策》</span>
            </p>
          </div>
        )}

        {step === 'verify' && (
          <div className="space-y-4">
            <h2 className="text-elderly-xl font-bold text-slate-800 mb-2">验证手机号</h2>
            <p className="text-elderly-sm text-slate-500 mb-6">
              验证码已发送至 {phone}
            </p>

            <div className="flex gap-3 justify-center">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <input
                  key={i}
                  type="text"
                  maxLength={1}
                  className="w-12 h-14 text-center text-xl font-bold border-2 border-slate-200 rounded-xl
                           focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
                />
              ))}
            </div>

            <button className="text-primary-600 font-medium text-sm mt-4 block mx-auto">
              60秒后重新发送
            </button>

            <button
              onClick={handleSubmit}
              className="btn-primary w-full mt-6"
            >
              验证并继续
            </button>
          </div>
        )}

        {step === 'consent' && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <Shield size={24} className="text-primary-600" />
              <h2 className="text-elderly-xl font-bold text-slate-800">授权选择</h2>
            </div>
            <p className="text-elderly-sm text-slate-500 mb-6">
              为了更好地为您服务，请选择愿意授权的内容
            </p>

            <div className="space-y-3">
              {[
                { key: 'basic', label: '基本健康建议推送', desc: '必选', required: true },
                { key: 'health', label: '健康档案存储', desc: '用于个性化建议', required: false },
                { key: 'activity', label: '活动与讲座通知', desc: '及时获取活动信息', required: false },
                { key: 'care', label: '定时关怀消息', desc: '每日健康小贴士', required: false },
              ].map((item) => (
                <label
                  key={item.key}
                  className="card flex items-center gap-4 cursor-pointer hover:bg-slate-50"
                >
                  <input
                    type="checkbox"
                    checked={consents[item.key as keyof typeof consents]}
                    onChange={(e) => {
                      if (!item.required) {
                        setConsents({ ...consents, [item.key]: e.target.checked });
                      }
                    }}
                    disabled={item.required}
                    className="w-6 h-6 rounded-lg border-2 border-slate-300 text-primary-600 
                             focus:ring-primary-500 checked:bg-primary-600 checked:border-primary-600"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-elderly-base font-medium text-slate-800">{item.label}</span>
                      {item.required && (
                        <span className="text-xs bg-primary-50 text-primary-600 px-2 py-0.5 rounded-full">必选</span>
                      )}
                    </div>
                    <p className="text-sm text-slate-400 mt-0.5">{item.desc}</p>
                  </div>
                </label>
              ))}
            </div>

            <p className="text-xs text-slate-400 mt-4 text-center">
              * 您可以随时在「我的 → 隐私与授权」中修改
            </p>

            <button
              onClick={handleSubmit}
              className="btn-primary w-full mt-6"
            >
              确认并开始使用
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
