'use client';

import { useState } from 'react';
import { 
  BarChart3, Users, Bot, Clock, FileText, 
  Calendar, CheckCircle, Settings, LogOut,
  Plus, Trash2, Edit3, Play, Wifi, WifiOff,
  TrendingUp, MessageCircle, Eye
} from 'lucide-react';
import { clsx } from 'clsx';

type Tab = 'dashboard' | 'users' | 'ai-config' | 'cron' | 'content' | 'system';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [showAddModel, setShowAddModel] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto">
        {activeTab === 'dashboard' && <DashboardView />}
        {activeTab === 'users' && <UsersView />}
        {activeTab === 'ai-config' && <AIConfigView />}
        {activeTab === 'cron' && <CronView />}
        {activeTab === 'system' && <SystemView />}
      </main>
    </div>
  );
}


function Sidebar({ activeTab, setActiveTab }: { activeTab: Tab; setActiveTab: (t: Tab) => void }) {
  const items = [
    { id: 'dashboard' as Tab, icon: BarChart3, label: '数据看板' },
    { id: 'users' as Tab, icon: Users, label: '客户管理' },
    { id: 'ai-config' as Tab, icon: Bot, label: 'AI模型配置' },
    { id: 'cron' as Tab, icon: Clock, label: '定时任务' },
    { id: 'content' as Tab, icon: FileText, label: '内容管理' },
    { id: 'system' as Tab, icon: Settings, label: '系统设置' },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-100 flex flex-col">
      <div className="p-6 border-b border-slate-100">
        <h1 className="text-lg font-bold text-primary-700">自在谷管理后台</h1>
        <p className="text-xs text-slate-400 mt-1">AI康养管家管理系统</p>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={clsx(
              'w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors',
              activeTab === item.id
                ? 'bg-primary-50 text-primary-700'
                : 'text-slate-600 hover:bg-slate-50'
            )}
          >
            <item.icon size={20} />
            {item.label}
          </button>
        ))}
      </nav>
      <div className="p-4 border-t border-slate-100">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-500 hover:bg-slate-50">
          <LogOut size={20} />
          退出登录
        </button>
      </div>
    </aside>
  );
}


function DashboardView() {
  const stats = [
    { label: '注册客户', value: '156', change: '+8', icon: Users, color: 'bg-blue-50 text-blue-600' },
    { label: '今日活跃', value: '43', change: '+12', icon: TrendingUp, color: 'bg-green-50 text-green-600' },
    { label: '今日对话', value: '267', change: '+45', icon: MessageCircle, color: 'bg-purple-50 text-purple-600' },
    { label: '关怀阅读率', value: '72%', change: '+5%', icon: Eye, color: 'bg-orange-50 text-orange-600' },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800 mb-6">数据看板</h2>
      <div className="grid grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.color}`}>
                <stat.icon size={20} />
              </div>
              <span className="text-xs text-green-500 font-medium">{stat.change}</span>
            </div>
            <div className="text-2xl font-bold text-slate-800">{stat.value}</div>
            <div className="text-sm text-slate-500 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Conversion Funnel */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-bold text-slate-800 mb-4">转化漏斗</h3>
        <div className="space-y-3">
          {[
            { label: '注册用户', value: 156, max: 156 },
            { label: '填写健康档案', value: 89, max: 156 },
            { label: '预约服务', value: 34, max: 156 },
            { label: '到访体验', value: 12, max: 156 },
            { label: '产生兴趣', value: 5, max: 156 },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-4">
              <span className="w-32 text-sm text-slate-600">{item.label}</span>
              <div className="flex-1 bg-slate-100 rounded-full h-6 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-end pr-2"
                  style={{ width: `${(item.value / item.max) * 100}%` }}
                >
                  <span className="text-xs text-white font-medium">{item.value}</span>
                </div>
              </div>
              <span className="w-12 text-sm text-slate-400 text-right">
                {Math.round((item.value / item.max) * 100)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


function UsersView() {
  const users = [
    { id: '1', name: '张先生', phone: '138****8888', tags: ['高意向', '关注体检'], lastActive: '2小时前', chats: 12 },
    { id: '2', name: '李阿姨', phone: '139****6666', tags: ['关注养老', '家有老人'], lastActive: '5小时前', chats: 8 },
    { id: '3', name: '王叔叔', phone: '137****5555', tags: ['新注册'], lastActive: '1天前', chats: 3 },
    { id: '4', name: '赵女士', phone: '136****4444', tags: ['已到访', '高意向'], lastActive: '3小时前', chats: 21 },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-800">客户管理</h2>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="搜索客户..."
            className="px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="text-left px-6 py-4 text-sm font-medium text-slate-600">客户</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-slate-600">手机号</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-slate-600">标签</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-slate-600">对话数</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-slate-600">最后活跃</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-slate-600">操作</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b border-slate-50 hover:bg-slate-50">
                <td className="px-6 py-4 font-medium text-slate-800">{user.name}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{user.phone}</td>
                <td className="px-6 py-4">
                  <div className="flex gap-1 flex-wrap">
                    {user.tags.map((tag) => (
                      <span key={tag} className="text-xs bg-primary-50 text-primary-600 px-2 py-0.5 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">{user.chats}</td>
                <td className="px-6 py-4 text-sm text-slate-400">{user.lastActive}</td>
                <td className="px-6 py-4">
                  <button className="text-primary-600 text-sm font-medium hover:underline">查看</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}


function AIConfigView() {
  const [showForm, setShowForm] = useState(false);
  const models = [
    {
      id: '1', name: 'Claude 3.5 Sonnet', provider: 'Anthropic',
      baseUrl: 'https://api.anthropic.com/v1', apiKey: 'sk-ant-***...***',
      model: 'claude-3-5-sonnet-20241022', status: 'connected', isDefault: true,
    },
    {
      id: '2', name: 'GPT-4o', provider: 'OpenAI',
      baseUrl: 'https://api.openai.com/v1', apiKey: 'sk-***...***',
      model: 'gpt-4o', status: 'connected', isDefault: false,
    },
    {
      id: '3', name: 'DeepSeek V3', provider: 'Custom',
      baseUrl: 'https://api.deepseek.com/v1', apiKey: 'sk-***...***',
      model: 'deepseek-chat', status: 'disconnected', isDefault: false,
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">AI 模型配置</h2>
          <p className="text-sm text-slate-500 mt-1">配置 Hermes Agent 使用的大模型 (支持任意 OpenAI-compatible API)</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-primary-700"
        >
          <Plus size={18} /> 添加模型
        </button>
      </div>

      {showForm && <AddModelForm onClose={() => setShowForm(false)} />}

      <div className="space-y-4">
        {models.map((model) => (
          <div key={model.id} className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className={clsx(
                  'w-3 h-3 rounded-full',
                  model.status === 'connected' ? 'bg-green-500' : 'bg-red-400'
                )} />
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-slate-800">{model.name}</h3>
                    {model.isDefault && (
                      <span className="text-xs bg-gold-500/10 text-gold-600 px-2 py-0.5 rounded-full font-medium">默认</span>
                    )}
                  </div>
                  <p className="text-sm text-slate-500 mt-0.5">{model.provider}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg">
                  <Play size={16} />
                </button>
                <button className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg">
                  <Edit3 size={16} />
                </button>
                <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-slate-400">Base URL:</span>
                <span className="ml-2 text-slate-700 font-mono text-xs">{model.baseUrl}</span>
              </div>
              <div>
                <span className="text-slate-400">API Key:</span>
                <span className="ml-2 text-slate-700 font-mono text-xs">{model.apiKey}</span>
              </div>
              <div>
                <span className="text-slate-400">Model:</span>
                <span className="ml-2 text-slate-700 font-mono text-xs">{model.model}</span>
              </div>
              <div>
                <span className="text-slate-400">状态:</span>
                <span className={clsx('ml-2 font-medium', model.status === 'connected' ? 'text-green-600' : 'text-red-500')}>
                  {model.status === 'connected' ? '✅ 已连接' : '❌ 连接失败'}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Hermes Agent Status */}
      <div className="mt-8">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Hermes Agent 连接状态</h3>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Wifi size={24} className="text-green-500" />
              <div>
                <p className="font-medium text-slate-800">Agent URL: http://10.0.1.5:8765</p>
                <p className="text-sm text-slate-500">运行时间: 72h | Cron 任务: 3 个活跃</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-sm text-green-600 font-medium bg-green-50 px-3 py-1 rounded-full">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" /> 在线
              </span>
              <button className="px-3 py-1.5 text-sm border border-slate-200 rounded-lg hover:bg-slate-50">配置</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


function AddModelForm({ onClose }: { onClose: () => void }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-primary-200 mb-6">
      <h3 className="text-lg font-bold text-slate-800 mb-4">添加新模型</h3>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">模型名称</label>
          <input className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" placeholder="例: Claude 3.5" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">Provider</label>
          <select className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm">
            <option>OpenAI</option>
            <option>Anthropic</option>
            <option>Custom (OpenAI-compatible)</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">Base URL</label>
          <input className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-mono" placeholder="https://api.openai.com/v1" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">API Key</label>
          <input type="password" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-mono" placeholder="sk-..." />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">模型名</label>
          <input className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-mono" placeholder="gpt-4o / claude-3-5-sonnet..." />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">Temperature</label>
          <input type="number" step="0.1" min="0" max="2" defaultValue="0.7" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" />
        </div>
      </div>
      <div className="flex items-center gap-2 mt-4">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" className="rounded" /> 设为默认模型
        </label>
      </div>
      <div className="flex gap-3 mt-6">
        <button className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700">
          测试连接并保存
        </button>
        <button onClick={onClose} className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50">
          取消
        </button>
      </div>
    </div>
  );
}


function CronView() {
  const jobs = [
    { id: '1', name: '每日早间关怀', schedule: '0 8 * * *', action: '生成个性化关怀消息', active: true, lastRun: '今天 08:00' },
    { id: '2', name: '每周健康贴士', schedule: '0 10 * * 1', action: '生成每周健康知识推送', active: true, lastRun: '本周一 10:00' },
    { id: '3', name: '预约提醒', schedule: '0 9 * * *', action: '检查明日预约并发送提醒', active: true, lastRun: '今天 09:00' },
    { id: '4', name: '每日运营复盘', schedule: '0 22 * * *', action: '生成每日运营数据报告', active: false, lastRun: '昨天 22:00' },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">定时任务管理</h2>
          <p className="text-sm text-slate-500 mt-1">Hermes Agent 内置 Cron 调度，自动执行关怀与提醒</p>
        </div>
        <button className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-primary-700">
          <Plus size={18} /> 新建任务
        </button>
      </div>

      <div className="space-y-3">
        {jobs.map((job) => (
          <div key={job.id} className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={clsx(
                  'w-3 h-3 rounded-full',
                  job.active ? 'bg-green-500' : 'bg-slate-300'
                )} />
                <div>
                  <h3 className="font-bold text-slate-800">{job.name}</h3>
                  <p className="text-sm text-slate-500 mt-0.5">{job.action}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono bg-slate-100 px-2 py-1 rounded text-slate-600">{job.schedule}</span>
                <span className="text-xs text-slate-400">上次: {job.lastRun}</span>
                <button className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg" title="手动触发">
                  <Play size={16} />
                </button>
                <button className="p-2 text-slate-400 hover:bg-slate-50 rounded-lg">
                  <Edit3 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


function SystemView() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800 mb-6">系统设置</h2>
      <div className="space-y-6">
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Hermes Agent 配置</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Agent 服务地址</label>
              <input defaultValue="http://10.0.1.5:8765" className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm font-mono" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Agent API Key (可选)</label>
              <input type="password" placeholder="如设置了认证则填写" className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-4">关怀消息设置</h3>
          <div className="space-y-4">
            <label className="flex items-center justify-between">
              <span className="text-sm text-slate-700">启用自动关怀消息</span>
              <input type="checkbox" defaultChecked className="w-5 h-5 rounded text-primary-600" />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-sm text-slate-700">高风险内容人工审核</span>
              <input type="checkbox" defaultChecked className="w-5 h-5 rounded text-primary-600" />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-sm text-slate-700">医疗合规过滤</span>
              <input type="checkbox" defaultChecked className="w-5 h-5 rounded text-primary-600" />
            </label>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-4">系统信息</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex justify-between py-2 border-b border-slate-50">
              <span className="text-slate-500">应用版本</span>
              <span className="text-slate-800 font-medium">v1.0.0</span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-50">
              <span className="text-slate-500">数据库状态</span>
              <span className="text-green-600 font-medium">✅ 正常</span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-50">
              <span className="text-slate-500">Redis 状态</span>
              <span className="text-green-600 font-medium">✅ 正常</span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-50">
              <span className="text-slate-500">Hermes Agent</span>
              <span className="text-green-600 font-medium">✅ 在线</span>
            </div>
          </div>
        </div>

        <button className="px-6 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700">
          保存配置
        </button>
      </div>
    </div>
  );
}
