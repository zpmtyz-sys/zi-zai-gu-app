# 中州自在谷 AI 康养管家 APP - 技术架构文档

## 1. 项目概述

### 1.1 产品定位
**「AI 康养管家 + 医疗集团背书 + 私域销售系统」**

面向中老年人群的移动端 AI 康养服务平台，核心是让客户通过日常健康管理服务建立信任，自然转化为自在谷康养项目的潜在客户。

### 1.2 核心架构原则
- **适老化优先**：大字体、高对比度、简洁操作
- **Hermes Agent 驱动**：所有 AI 能力通过 Hermes Agent 提供
- **可配置的模型后端**：管理员可配置任意 base_url + API Key
- **Cron 内置自动化**：自动定时关怀、提醒、运营任务
- **医疗合规**：所有生成内容经合规审核层过滤

---

## 2. 系统架构

### 2.1 整体架构图

```
┌─────────────────────────────────────────────────────────────────────┐
│                         客户端 (Next.js PWA)                          │
│   注册/登录 │ AI 对话 │ 健康档案 │ 活动预约 │ 康养资讯 │ 个人中心        │
└──────────────────────────────┬──────────────────────────────────────┘
                               │ HTTPS / WebSocket
┌──────────────────────────────▼──────────────────────────────────────┐
│                    API Gateway (Next.js API Routes)                   │
│              JWT Auth │ Rate Limit │ Request Validation               │
└──────────────────────────────┬──────────────────────────────────────┘
                               │
┌──────────────────────────────▼──────────────────────────────────────┐
│                      后端服务 (FastAPI)                                │
│                                                                       │
│  ┌─────────────┐  ┌─────────────┐  ┌──────────────┐  ┌───────────┐ │
│  │ 用户服务     │  │ 对话服务     │  │ 客户画像服务  │  │ 定时任务   │ │
│  │ (Auth/CRUD) │  │ (Chat API)  │  │ (Profile)    │  │ (Cron)    │ │
│  └─────────────┘  └─────────────┘  └──────────────┘  └───────────┘ │
│                                                                       │
│  ┌─────────────┐  ┌─────────────┐  ┌──────────────┐  ┌───────────┐ │
│  │ 内容服务     │  │ 预约服务     │  │ 合规审核服务  │  │ 通知服务   │ │
│  │ (Articles)  │  │ (Booking)   │  │ (Compliance) │  │ (Notify)  │ │
│  └─────────────┘  └─────────────┘  └──────────────┘  └───────────┘ │
└──────────────────────────────┬──────────────────────────────────────┘
                               │
┌──────────────────────────────▼──────────────────────────────────────┐
│                    Hermes Agent (远程服务器)                           │
│                                                                       │
│  ┌───────────────────────────────────────────────────────────────┐   │
│  │ hermes gateway (API模式)                                       │   │
│  │                                                                │   │
│  │  ├─ 康养知识 RAG (向量知识库)                                   │   │
│  │  ├─ 客户画像 Agent (个性化分析)                                 │   │
│  │  ├─ 医疗合规 Agent (内容过滤)                                   │   │
│  │  ├─ 销售策略 Agent (转化建议)                                   │   │
│  │  ├─ Cron 调度器 (定时关怀/提醒)                                 │   │
│  │  └─ Skills (自我进化的知识能力)                                  │   │
│  └───────────────────────────────────────────────────────────────┘   │
│                                                                       │
│  模型后端: Claude / GPT / 其它 OpenAI-compatible API                  │
│  (管理员可通过后台配置 base_url + API Key)                            │
└───────────────────────────────────────────────────────────────────────┘
                               │
┌──────────────────────────────▼──────────────────────────────────────┐
│                         数据层                                        │
│                                                                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐               │
│  │ PostgreSQL   │  │ Redis        │  │ MinIO/S3     │               │
│  │ (主数据库)    │  │ (缓存/会话)   │  │ (文件存储)    │               │
│  └──────────────┘  └──────────────┘  └──────────────┘               │
└───────────────────────────────────────────────────────────────────────┘
```

### 2.2 Hermes Agent 部署方案

#### 部署位置：独立云服务器

Hermes Agent 部署在**独立的云服务器**上（推荐阿里云/腾讯云 2C4G 起步），原因：

1. **Hermes Agent 是持久进程**：它维护自己的会话状态、记忆、Skills
2. **内置 Cron 调度器**：需要 7x24 运行来执行定时关怀任务
3. **模型路由**：通过 Hermes 的 `hermes model` 机制切换模型
4. **与应用后端分离**：降低耦合，互不影响

#### 通信方式

```
App 后端 (FastAPI) ──── HTTP API ────► Hermes Agent (独立服务器)
                                        ├── hermes gateway (REST API 模式)
                                        ├── 管理员配置的 LLM base_url
                                        └── Cron 自动任务 → 回调 App 后端
```

#### Hermes Agent 配置要点

```yaml
# Hermes Agent 关键配置
model:
  provider: "openai-compatible"
  base_url: "${ADMIN_CONFIGURED_BASE_URL}"  # 管理员后台可配置
  api_key: "${ADMIN_CONFIGURED_API_KEY}"    # 管理员后台可配置
  model: "${ADMIN_CONFIGURED_MODEL}"        # 管理员后台可配置

gateway:
  mode: api  # 以 API 模式运行，接收后端转发的请求
  port: 8765

cron:
  enabled: true
  jobs:
    - name: "daily_care_message"
      schedule: "0 8 * * *"       # 每天早 8 点
      action: "generate_daily_care"
    - name: "weekly_health_tip"
      schedule: "0 10 * 1"        # 每周一 10 点
      action: "generate_weekly_tip"
    - name: "appointment_reminder"
      schedule: "0 9 * * *"       # 每天 9 点检查预约提醒
      action: "check_appointments"
```

---

## 3. 数据库设计

### 3.1 核心表结构

```sql
-- 用户表 (客户)
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    phone VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(100),
    avatar_url TEXT,
    password_hash VARCHAR(255) NOT NULL,
    gender VARCHAR(10),
    birth_date DATE,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    is_active BOOLEAN DEFAULT true,
    notification_enabled BOOLEAN DEFAULT true,
    consent_health_data BOOLEAN DEFAULT false,
    consent_marketing BOOLEAN DEFAULT false
);

-- 健康档案
CREATE TABLE health_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    height DECIMAL(5,2),
    weight DECIMAL(5,2),
    blood_type VARCHAR(10),
    chronic_diseases TEXT[],
    allergies TEXT[],
    medications TEXT[],
    family_medical_history TEXT,
    lifestyle_notes TEXT,
    last_checkup_date DATE,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- 家庭成员
CREATE TABLE family_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    name VARCHAR(100) NOT NULL,
    relationship VARCHAR(50) NOT NULL,
    age INTEGER,
    health_concerns TEXT[],
    created_at TIMESTAMP DEFAULT NOW()
);

-- 对话记录
CREATE TABLE conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    title VARCHAR(255),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    is_archived BOOLEAN DEFAULT false
);

-- 消息
CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_id UUID REFERENCES conversations(id),
    role VARCHAR(20) NOT NULL, -- 'user' | 'assistant' | 'system'
    content TEXT NOT NULL,
    metadata JSONB,
    created_at TIMESTAMP DEFAULT NOW()
);

-- 定时关怀记录
CREATE TABLE care_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    content TEXT NOT NULL,
    message_type VARCHAR(50), -- 'daily_care' | 'health_tip' | 'reminder' | 'activity'
    status VARCHAR(20) DEFAULT 'pending', -- 'pending' | 'sent' | 'read' | 'failed'
    scheduled_at TIMESTAMP,
    sent_at TIMESTAMP,
    read_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW()
);

-- 活动/预约
CREATE TABLE appointments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    title VARCHAR(255) NOT NULL,
    type VARCHAR(50), -- 'checkup' | 'lecture' | 'visit' | 'consultation'
    scheduled_date TIMESTAMP NOT NULL,
    location TEXT,
    notes TEXT,
    status VARCHAR(20) DEFAULT 'confirmed',
    reminder_sent BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT NOW()
);

-- 康养文章/资讯
CREATE TABLE articles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    summary TEXT,
    content TEXT NOT NULL,
    cover_image_url TEXT,
    category VARCHAR(50), -- 'nutrition' | 'exercise' | 'mental' | 'checkup' | 'lifestyle'
    tags TEXT[],
    author VARCHAR(100),
    is_published BOOLEAN DEFAULT false,
    published_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW()
);

-- 管理员
CREATE TABLE admins (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL, -- 'super_admin' | 'admin' | 'operator' | 'sales' | 'doctor'
    name VARCHAR(100),
    phone VARCHAR(20),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW()
);

-- AI 模型配置
CREATE TABLE ai_model_configs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    provider VARCHAR(50) NOT NULL, -- 'openai' | 'anthropic' | 'custom'
    base_url TEXT NOT NULL,
    api_key_encrypted TEXT NOT NULL,
    model_name VARCHAR(100) NOT NULL,
    is_active BOOLEAN DEFAULT true,
    is_default BOOLEAN DEFAULT false,
    max_tokens INTEGER DEFAULT 4096,
    temperature DECIMAL(3,2) DEFAULT 0.7,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- 系统配置
CREATE TABLE system_configs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    key VARCHAR(100) UNIQUE NOT NULL,
    value TEXT NOT NULL,
    description TEXT,
    updated_at TIMESTAMP DEFAULT NOW()
);

-- 客户标签
CREATE TABLE user_tags (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    tag VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

-- 销售跟进记录
CREATE TABLE sales_follow_ups (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    admin_id UUID REFERENCES admins(id),
    action_type VARCHAR(50), -- 'call' | 'message' | 'visit' | 'ai_suggestion'
    content TEXT,
    next_action TEXT,
    next_action_date DATE,
    created_at TIMESTAMP DEFAULT NOW()
);
```

---

## 4. API 接口设计

### 4.1 客户端 API

| 模块 | 方法 | 路径 | 说明 |
|------|------|------|------|
| 认证 | POST | `/api/auth/register` | 手机号注册 |
| 认证 | POST | `/api/auth/login` | 手机号+密码登录 |
| 认证 | POST | `/api/auth/sms-code` | 发送验证码 |
| 认证 | POST | `/api/auth/verify-code` | 验证码校验 |
| 对话 | POST | `/api/chat/send` | 发送消息给 AI |
| 对话 | GET | `/api/chat/conversations` | 获取对话列表 |
| 对话 | GET | `/api/chat/messages/{conv_id}` | 获取对话消息 |
| 对话 | WS | `/api/chat/ws` | WebSocket 实时对话 |
| 健康 | GET | `/api/health/profile` | 获取健康档案 |
| 健康 | PUT | `/api/health/profile` | 更新健康档案 |
| 健康 | GET | `/api/health/family` | 获取家庭成员 |
| 健康 | POST | `/api/health/family` | 添加家庭成员 |
| 内容 | GET | `/api/articles` | 康养文章列表 |
| 内容 | GET | `/api/articles/{id}` | 文章详情 |
| 预约 | GET | `/api/appointments` | 我的预约 |
| 预约 | POST | `/api/appointments` | 创建预约 |
| 关怀 | GET | `/api/care/messages` | 获取关怀消息 |
| 关怀 | PUT | `/api/care/messages/{id}/read` | 标记已读 |
| 用户 | GET | `/api/user/profile` | 个人信息 |
| 用户 | PUT | `/api/user/profile` | 更新个人信息 |
| 用户 | PUT | `/api/user/settings` | 更新偏好设置 |

### 4.2 管理后台 API

| 模块 | 方法 | 路径 | 说明 |
|------|------|------|------|
| 认证 | POST | `/api/admin/login` | 管理员登录 |
| 客户 | GET | `/api/admin/users` | 客户列表 |
| 客户 | GET | `/api/admin/users/{id}` | 客户详情 |
| 客户 | PUT | `/api/admin/users/{id}/tags` | 更新标签 |
| AI配置 | GET | `/api/admin/ai-config` | 获取 AI 模型配置 |
| AI配置 | POST | `/api/admin/ai-config` | 新增模型配置 |
| AI配置 | PUT | `/api/admin/ai-config/{id}` | 修改模型配置 |
| AI配置 | DELETE | `/api/admin/ai-config/{id}` | 删除模型配置 |
| 系统 | GET | `/api/admin/system-config` | 系统配置 |
| 系统 | PUT | `/api/admin/system-config` | 更新系统配置 |
| 内容 | POST | `/api/admin/articles` | 发布文章 |
| 内容 | PUT | `/api/admin/articles/{id}` | 编辑文章 |
| 数据 | GET | `/api/admin/dashboard` | 数据看板 |
| 销售 | GET | `/api/admin/follow-ups` | 销售跟进列表 |
| 定时 | GET | `/api/admin/cron-jobs` | 定时任务列表 |
| 定时 | POST | `/api/admin/cron-jobs` | 创建定时任务 |
| 定时 | PUT | `/api/admin/cron-jobs/{id}` | 修改定时任务 |

### 4.3 Hermes Agent 通信 API

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | `/hermes/chat` | 发送对话请求给 Hermes |
| POST | `/hermes/generate-care` | 生成个性化关怀消息 |
| POST | `/hermes/compliance-check` | 合规审核 |
| GET | `/hermes/status` | Agent 状态检查 |
| POST | `/hermes/cron/trigger` | 手动触发定时任务 |
| PUT | `/hermes/config/model` | 更新模型配置 |

---

## 5. 部署架构

### 5.1 服务器规划

| 服务 | 推荐配置 | 部署方式 |
|------|---------|---------|
| App 前端 (Next.js) | 2C4G | Docker / Vercel |
| App 后端 (FastAPI) | 2C4G | Docker |
| Hermes Agent | 2C4G (最低) | 独立部署, 保持长期运行 |
| PostgreSQL | 2C8G | Docker / 云数据库 |
| Redis | 1C2G | Docker / 云 Redis |
| MinIO | 2C4G | Docker |
| Nginx | 与前端同机 | Docker |

### 5.2 Docker Compose 部署

```yaml
version: '3.8'
services:
  frontend:
    build: ./frontend
    ports: ["3000:3000"]
    environment:
      - NEXT_PUBLIC_API_URL=http://backend:8000

  backend:
    build: ./backend
    ports: ["8000:8000"]
    depends_on: [postgres, redis]
    environment:
      - DATABASE_URL=postgresql://...
      - REDIS_URL=redis://redis:6379
      - HERMES_AGENT_URL=http://hermes-server:8765

  postgres:
    image: postgres:16
    volumes: ["pgdata:/var/lib/postgresql/data"]

  redis:
    image: redis:7-alpine
    volumes: ["redisdata:/data"]

  minio:
    image: minio/minio
    volumes: ["miniodata:/data"]
```

### 5.3 Hermes Agent 独立部署

```bash
# 在 Hermes 服务器上
curl -fsSL https://raw.githubusercontent.com/NousResearch/hermes-agent/main/scripts/install.sh | bash
hermes setup
hermes model  # 配置 LLM (管理员通过后台界面设置)
hermes gateway start --port 8765  # API 模式启动
```

---

## 6. 安全设计

### 6.1 数据安全
- 所有 API Key 使用 AES-256 加密存储
- 健康数据字段级加密
- HTTPS 全链路
- 用户可随时删除个人数据（GDPR/个保法合规）

### 6.2 访问控制 (RBAC)
- **超级管理员**：全部权限
- **管理员**：客户管理、AI 配置、内容管理
- **运营**：内容发布、活动管理
- **销售**：查看分配客户、跟进记录
- **医生/健康顾问**：审核医疗相关内容

### 6.3 合规审核流
```
AI 生成内容 → 关键词过滤 → 医疗合规 Agent 审核 → 
  ├─ 低风险 → 自动发送
  ├─ 中风险 → 人工审核后发送
  └─ 高风险 → 拒绝 + 转人工医生
```

---

## 7. 技术选型总结

| 层级 | 技术 | 理由 |
|------|------|------|
| 前端框架 | Next.js 14 (App Router) | SSR/SSG、API Routes、PWA 支持 |
| UI 组件 | Tailwind CSS + Headless UI | 高度可定制、适老化设计 |
| 后端框架 | FastAPI | 高性能、类型安全、WebSocket 支持 |
| 数据库 | PostgreSQL 16 | 可靠、支持 JSON、向量扩展 |
| 缓存 | Redis 7 | 会话、限流、消息队列 |
| AI Agent | Hermes Agent | 自学习、Cron 内置、多模型支持 |
| 文件存储 | MinIO | S3 兼容、自托管 |
| 容器化 | Docker + Docker Compose | 一键部署 |
| 认证 | JWT + SMS OTP | 适合手机号体系 |
