# 电商独立站

一个轻量级的电商独立站，使用 Next.js + SQLite + Stripe 构建。

## 技术栈

- **前端**: Next.js 15 (App Router)
- **样式**: Tailwind CSS
- **后端**: Next.js API Routes
- **数据库**: SQLite (better-sqlite3)
- **ORM**: Drizzle ORM
- **支付**: Stripe

## 功能特性

- ✅ 商品展示列表
- ✅ 商品详情页
- ✅ 购物车功能
- ✅ 结账流程
- ✅ Stripe 支付集成
- ✅ 订单管理

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

复制 `.env.example` 到 `.env` 并配置：

```bash
cp .env.example .env
```

编辑 `.env` 文件：
- 设置 `NEXT_PUBLIC_API_URL`（本地开发为 `http://localhost:3000`）
- 设置 `STRIPE_SECRET_KEY`（从 Stripe 后台获取）

### 3. 初始化数据库

```bash
# 生成数据库迁移文件
npx drizzle-kit generate

# 运行迁移
npx drizzle-kit push

# 插入示例数据
npm run seed
```

### 4. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000

## 项目结构

```
ecommerce/
├── app/
│   ├── api/
│   │   ├── products/          # 商品 API
│   │   ├── cart/              # 购物车 API
│   │   └── checkout/          # 结账 API
│   ├── products/              # 商品页面
│   ├── cart/                  # 购物车页面
│   ├── checkout/success/      # 结账成功页面
│   ├── page.tsx               # 首页
│   └── globals.css            # 全局样式
├── lib/
│   ├── db.ts                  # 数据库配置
│   ├── schema.ts              # 数据库 schema
│   └── seed.ts                # 示例数据
├── drizzle.config.ts          # Drizzle 配置
└── package.json
```

## 数据库 Schema

### Products 表
- id: 商品 ID
- name: 商品名称
- slug: URL 友好的标识
- description: 商品描述
- price: 价格（整数）
- stock: 库存数量
- image: 商品图片
- createdAt: 创建时间
- updatedAt: 更新时间

### Orders 表
- id: 订单 ID
- email: 客户邮箱
- total: 订单总额
- status: 订单状态
- createdAt: 创建时间

### OrderItems 表
- id: 订单项 ID
- orderId: 关联订单 ID
- productId: 关联商品 ID
- quantity: 数量
- price: 单价

## Stripe 配置

1. 注册 Stripe 账号：https://stripe.com
2. 创建支付意图：https://dashboard.stripe.com/test/payments
3. 获取 API 密钥
4. 在 `.env` 中配置 `STRIPE_SECRET_KEY`

## 生产部署

### 部署到 Vercel

```bash
npm run build
vercel deploy
```

### 部署到其他平台

需要：
1. 配置环境变量
2. 使用 SQLite（推荐）或迁移到 PostgreSQL
3. 配置 Stripe webhook

## 未来功能

- [ ] 用户认证系统
- [ ] 订单管理后台
- [ ] 商品搜索和筛选
- [ ] 评论和评分
- [ ] 优惠券系统
- [ ] 多语言支持
