# 中州自在谷 AI 康养管家 APP

> Claude + GPT + 自在康养：每个家庭身边的 AI 康养管家

## 项目概述

这是一套 **「AI 康养管家 + 医疗集团背书 + 私域销售系统」**，为中老年用户提供免费的健康管理、体检规划、康养生活咨询服务。通过 Hermes Agent 提供智能 AI 对话能力，内置 Cron 定时关怀系统，实现自动化个性化服务。

## 核心特点

- 🤖 **AI 康养管家**：基于 Hermes Agent，支持配置任意大模型 (Claude/GPT/DeepSeek等)
- 👴 **适老化设计**：大字体、高对比度、简洁操作、大触控区域
- ⏰ **自动关怀**：内置 Cron 定时任务，每日自动发送个性化健康关怀
- 🏥 **医疗合规**：所有 AI 生成内容经合规审核，高风险自动转人工
- 📊 **销售赋能**：管理后台数据看板、客户画像、转化漏斗
- 🔧 **灵活配置**：管理员可配置任意 base_url + API Key 连接大模型

## 技术栈

| 层级 | 技术 |
|------|------|
| 前端 | Next.js 14 + TypeScript + Tailwind CSS |
| 后端 | FastAPI (Python) |
| AI Agent | Hermes Agent (NousResearch) |
| 数据库 | PostgreSQL 16 |
| 缓存 | Redis 7 |
| 文件存储 | MinIO |
| 容器化 | Docker + Docker Compose |

## 项目结构

```
zi-zai-gu-app/
├── frontend/          # Next.js 前端
│   ├── src/app/
│   │   ├── (client)/ # 客户端页面 (首页/对话/服务/消息/个人)
│   │   ├── auth/     # 登录注册
│   │   └── admin/    # 管理后台
│   ├── src/components/
│   └── src/lib/      # 工具库、状态管理、API客户端
├── backend/           # FastAPI 后端
│   └── app/
│       ├── api/      # API 路由
│       ├── core/     # 配置、安全、数据库
│       ├── cron/     # 定时任务
│       ├── models/   # 数据模型
│       └── services/ # 业务逻辑
├── docs/              # 设计文档
│   ├── TECHNICAL_ARCHITECTURE.md
│   └── UI_DESIGN.md
└── docker-compose.yml
```

## 快速开始

### 前提条件

- Node.js 18+
- Python 3.11+
- Docker & Docker Compose (用于数据库等依赖)

### 前端开发

```bash
cd frontend
npm install
npm run dev   # 访问 http://localhost:3000
```

### 后端开发

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### Docker 一键部署

```bash
docker-compose up -d
```

### Hermes Agent 部署 (独立服务器)

```bash
# 在 Hermes Agent 服务器上
curl -fsSL https://raw.githubusercontent.com/NousResearch/hermes-agent/main/scripts/install.sh | bash
hermes setup
hermes model   # 选择/配置 LLM
hermes gateway start --port 8765  # API 模式启动
```

## 管理后台

访问 `/admin` 进入管理后台：

- **默认账号**: admin
- **默认密码**: admin123

管理员可以：
- 配置 AI 模型 (任意 OpenAI-compatible base_url + API Key)
- 管理定时关怀任务
- 查看客户数据和转化漏斗
- 审核 AI 生成的医疗相关内容
- 配置 Hermes Agent 连接

## 架构说明

详见 `docs/TECHNICAL_ARCHITECTURE.md`

## UI 设计

详见 `docs/UI_DESIGN.md`

## 许可证

私有项目 - 中州自在谷康养集团
