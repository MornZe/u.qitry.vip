# 极简短链接系统

一个使用 Next.js、Tailwind CSS 和 Neon PostgreSQL 构建的现代短链接生成系统。

## 功能特性

- ⚡ **快速生成**：一键将长 URL 转换为 5 字符短码
- 📊 **点击追踪**：自动记录每个短链接被点击的次数
- 🗑️ **链接管理**：查看、复制和删除已生成的短链接
- 🎨 **现代 UI**：极简设计，响应式布局
- 🔐 **安全验证**：URL 验证和自动规范化
- 💾 **持久存储**：所有数据保存在 Neon PostgreSQL 数据库中

## 技术栈

- **框架**：Next.js 16
- **数据库**：Neon PostgreSQL + @neondatabase/serverless
- **状态管理**：SWR 用于数据获取和缓存
- **UI 组件**：shadcn/ui
- **样式**：Tailwind CSS v4 + 自定义设计令牌
- **图标**：Lucide React

## 快速开始

### 1. 设置数据库

执行初始化脚本创建 `short_links` 表：

```bash
# 从 Vercel 项目设置中的 "Vars" 部分设置 DATABASE_URL
# DATABASE_URL 应该是你的 Neon PostgreSQL 连接字符串
```

或手动执行以下 SQL：

```sql
CREATE TABLE IF NOT EXISTS short_links (
  id BIGSERIAL PRIMARY KEY,
  short_code VARCHAR(10) UNIQUE NOT NULL,
  original_url TEXT NOT NULL,
  clicks BIGINT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_short_code ON short_links(short_code);
```

### 2. 环境变量

在你的 Vercel 项目设置中添加：

- `DATABASE_URL`：Neon 数据库连接字符串

### 3. 安装并运行

```bash
# 安装依赖
pnpm install

# 运行开发服务器
pnpm dev

# 访问 http://localhost:3000
```

## API 端点

### POST /api/short-links
创建新的短链接

```json
{
  "url": "https://example.com/very/long/url/path"
}
```

**响应**：
```json
{
  "shortCode": "abc12",
  "shortUrl": "http://localhost:3000/abc12"
}
```

### GET /api/short-links
获取所有生成的短链接列表

**响应**：
```json
[
  {
    "shortCode": "abc12",
    "originalUrl": "https://example.com/very/long/url/path",
    "clicks": 5,
    "createdAt": "2024-01-01T12:00:00.000Z"
  }
]
```

### DELETE /api/short-links
删除指定的短链接

```json
{
  "shortCode": "abc12"
}
```

### GET /[shortCode]
重定向到原始 URL（自动记录点击）

## 短码规则

- **长度**：5 个字符
- **字符集**：a-z, A-Z, 1-9（去掉 0 以避免混淆）
- **碰撞处理**：自动生成唯一短码，最多重试 5 次
- **可能的组合**：57^5 = ~602 百万个唯一短码

## 项目结构

```
app/
├── page.tsx                      # 主页面
├── layout.tsx                    # 根布局
├── globals.css                   # 全局样式和设计令牌
├── api/
│   └── short-links/
│       └── route.ts              # API 路由
└── [shortCode]/
    └── route.ts                  # 重定向路由

components/
├── ui/                           # shadcn/ui 组件
├── url-form.tsx                  # URL 输入表单
└── short-links-list.tsx         # 短链接列表

lib/
├── utils.ts                      # 工具函数
└── short-url.ts                  # 短链接业务逻辑

scripts/
└── 001-create-short-links-table.sql  # 数据库初始化脚本
```

## 主要文件说明

### lib/short-url.ts
包含所有短链接相关的业务逻辑：
- `generateShortCode()`：生成随机短码
- `generateUniqueShortCode()`：生成唯一短码
- `createShortLink()`：创建新短链接
- `getShortLinkAndRecordClick()`：获取链接并记录点击
- `getAllShortLinks()`：获取所有链接
- `deleteShortLink()`：删除链接

### components/url-form.tsx
URL 输入表单组件，包含：
- URL 输入字段
- 自动 URL 规范化
- 生成短链接
- 复制链接到剪贴板

### components/short-links-list.tsx
短链接列表展示组件，包含：
- 列出所有已生成的链接
- 显示点击统计
- 打开、复制和删除功能
- 时间戳显示

## 设计特色

- **颜色方案**：蓝色主色调（#48 0.149 257.5），配合简洁的灰色和白色
- **响应式设计**：完全移动端兼容
- **极简风格**：专注于用户体验，UI 简洁直观
- **深色模式支持**：自动适配系统偏好设置

## 部署到 Vercel

```bash
# 推送到 GitHub
git push

# 在 Vercel 中：
# 1. 导入项目
# 2. 添加环境变量 DATABASE_URL
# 3. 点击 Deploy

# 在生产环境中设置 NEXT_PUBLIC_BASE_URL
# 用于生成正确的短链接 URL
```

## 扩展功能建议

- 添加用户认证和链接所有权
- 实现自定义短码（而不是随机生成）
- 添加链接过期设置
- 实现分析仪表板，显示点击统计和趋势
- 添加二维码生成功能
- 实现批量导入/导出
- 添加链接分组和标签

## 许可证

MIT

---

**提示**：确保在 Vercel 项目设置中正确配置 `DATABASE_URL` 环境变量，否则应用将无法连接到数据库。
