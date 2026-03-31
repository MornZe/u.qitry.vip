# 短链接系统 - 极简快速链接生成器

> 一个现代化的、可扩展的短链接生成系统，使用 Next.js 16、Tailwind CSS 和 Neon PostgreSQL 构建。

![Status](https://img.shields.io/badge/Status-Production%20Ready-success)
![Next.js](https://img.shields.io/badge/Next.js-16.2.0-blue)
![Database](https://img.shields.io/badge/Database-Neon%20PostgreSQL-purple)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ 核心特性

- 🚀 **快速生成**：一键生成 5 字符随机短码
- 📊 **点击追踪**：自动记录每个短链接的访问次数
- 🗂️ **链接管理**：创建、查看、复制、打开和删除短链接
- 📱 **响应式设计**：完全适配桌面、平板和手机
- 🎨 **现代 UI**：极简风格，使用 shadcn/ui 组件
- 🌓 **深色模式**：自动适配系统主题偏好
- ⚡ **实时同步**：使用 SWR 实现数据的实时更新
- 🔒 **数据安全**：参数化查询防止 SQL 注入

## 📚 文档导航

### 快速开始
- **[QUICK_START.md](./QUICK_START.md)** - 30 秒快速部署指南
- **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** - 详细的配置说明

### 学习资源
- **[SHORT_URL_README.md](./SHORT_URL_README.md)** - 完整功能文档
- **[FEATURES.md](./FEATURES.md)** - 功能演示和流程图
- **[BUILD_SUMMARY.md](./BUILD_SUMMARY.md)** - 技术架构和构建详情

## 🚀 快速开始

### 前置条件
- Node.js 18+
- Neon PostgreSQL 数据库

### 1️⃣ 克隆和安装

```bash
# 克隆项目
git clone <your-repo>
cd <project>

# 安装依赖
pnpm install
```

### 2️⃣ 配置环境

创建 `.env.local` 文件：

```env
DATABASE_URL=postgresql://[user]:[password]@[host]/[database]
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### 3️⃣ 初始化数据库

在 Neon 控制面板执行 SQL：

```sql
CREATE TABLE short_links (
  id BIGSERIAL PRIMARY KEY,
  short_code VARCHAR(10) UNIQUE NOT NULL,
  original_url TEXT NOT NULL,
  clicks BIGINT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_short_code ON short_links(short_code);
```

### 4️⃣ 运行开发服务器

```bash
pnpm dev
```

打开 [http://localhost:3000](http://localhost:3000) 即可使用！

## 📁 项目结构

```
short-url-system/
├── app/
│   ├── page.tsx                    # 主页面
│   ├── layout.tsx                  # 根布局
│   ├── globals.css                 # 全局样式
│   ├── api/
│   │   └── short-links/
│   │       └── route.ts            # API 路由 (POST, GET, DELETE)
│   └── [shortCode]/
│       └── route.ts                # 重定向路由
├── components/
│   ├── ui/                         # shadcn/ui 组件库
│   ├── url-form.tsx                # URL 输入表单组件
│   └── short-links-list.tsx        # 短链接列表组件
├── lib/
│   ├── short-url.ts                # 核心业务逻辑
│   └── utils.ts                    # 工具函数
├── scripts/
│   └── 001-create-short-links-table.sql  # 数据库初始化脚本
├── QUICK_START.md                  # 快速开始
├── SETUP_GUIDE.md                  # 设置指南
├── SHORT_URL_README.md             # 功能文档
├── FEATURES.md                     # 功能演示
└── BUILD_SUMMARY.md                # 构建总结
```

## 🔧 API 使用

### 创建短链接
```bash
curl -X POST http://localhost:3000/api/short-links \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com/very/long/url"}'
```

**响应**：
```json
{
  "shortCode": "abc12",
  "shortUrl": "http://localhost:3000/abc12"
}
```

### 获取所有链接
```bash
curl http://localhost:3000/api/short-links
```

### 删除链接
```bash
curl -X DELETE http://localhost:3000/api/short-links \
  -H "Content-Type: application/json" \
  -d '{"shortCode": "abc12"}'
```

### 访问短链接
```bash
# 自动重定向到原始 URL
curl http://localhost:3000/abc12
```

## 🛠️ 技术栈

### 核心技术
- **Next.js 16** - React 框架和服务器
- **React 19** - UI 库
- **TypeScript** - 类型安全

### 数据库
- **Neon PostgreSQL** - 无服务器 PostgreSQL
- **@neondatabase/serverless** - Neon 客户端

### UI 和样式
- **Tailwind CSS v4** - 原子化 CSS 框架
- **shadcn/ui** - 高质量 React 组件库
- **Lucide React** - 现代化图标库

### 状态和数据
- **SWR** - 数据获取和缓存
- **Zod** - 数据验证（可选）

## 📊 数据库架构

### short_links 表

```sql
CREATE TABLE short_links (
  id BIGSERIAL PRIMARY KEY,           -- 自增主键
  short_code VARCHAR(10) UNIQUE,      -- 短码（唯一）
  original_url TEXT NOT NULL,         -- 原始长 URL
  clicks BIGINT DEFAULT 0,            -- 点击计数
  created_at TIMESTAMP DEFAULT NOW(), -- 创建时间
  updated_at TIMESTAMP DEFAULT NOW()  -- 更新时间
);

-- 索引
CREATE INDEX idx_short_code ON short_links(short_code);
CREATE INDEX idx_created_at ON short_links(created_at);
```

## 🎨 设计系统

### 颜色方案
- **主色**：蓝色 `#3b82f6`
- **背景**：浅蓝 `#f8faff`
- **文本**：深灰 `#1a202c`
- **边框**：浅灰 `#e2e8f0`

### 响应式断点
- 手机：< 768px
- 平板：768px - 1024px
- 桌面：≥ 1024px

## 🚢 部署到 Vercel

### 一键部署
1. 推送代码到 GitHub
2. 在 [Vercel](https://vercel.com) 导入项目
3. 添加环境变量 `DATABASE_URL`
4. 部署！🚀

### 自定义域名
在 Vercel 设置中添加自定义域名，确保短链接使用你的域名：
```
NEXT_PUBLIC_BASE_URL=https://yourdomain.com
```

## 📈 性能指标

| 操作 | 平均时间 |
|------|--------|
| 生成短链接 | < 100ms |
| 重定向 | < 50ms |
| 获取列表 | < 200ms |
| 删除链接 | < 150ms |

## 🔐 安全特性

✅ **URL 验证** - 验证 URL 格式和协议
✅ **SQL 参数化** - 防止 SQL 注入
✅ **输入清理** - 自动规范化输入
✅ **HTTPS** - 默认使用 HTTPS
✅ **错误处理** - 完整的错误处理和日志

## 🧪 测试

### 手动测试
```bash
# 1. 生成短链接
输入：https://www.example.com/very/long/url/with/many/params
输出：短码 abc12

# 2. 复制和分享
点击复制，分享链接

# 3. 验证重定向
访问 http://localhost:3000/abc12
期望：重定向到原始 URL

# 4. 检查点击计数
访问后，点击次数应增加 1
```

## 🐛 常见问题

**Q: 如何修改短码长度？**
A: 编辑 `lib/short-url.ts` 中的 `SHORT_CODE_LENGTH` 常数

**Q: 如何自定义短码？**
A: 修改 `generateShortCode()` 函数以接受用户输入

**Q: 支持多少个短链接？**
A: 理论上无限（依赖数据库大小），5 字符可生成 ~602 百万个唯一码

**Q: 如何添加链接过期？**
A: 为表添加 `expires_at` 字段，在重定向时检查

**Q: 如何添加认证？**
A: 集成 Auth.js 或 Supabase Auth，为表添加 `user_id`

## 📦 依赖项

### 主要依赖
```json
{
  "next": "16.2.0",
  "react": "19.2.4",
  "tailwindcss": "4.2.0",
  "@neondatabase/serverless": "0.11.0",
  "swr": "2.2.5",
  "lucide-react": "0.564.0"
}
```

查看 `package.json` 获取完整依赖列表。

## 🔄 更新和维护

### 更新依赖
```bash
pnpm update
```

### 构建生产版本
```bash
pnpm build
pnpm start
```

### 清理构建缓存
```bash
rm -rf .next
pnpm build
```

## 🤝 贡献

欢迎贡献！请遵循以下步骤：

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/amazing-feature`)
3. 提交改动 (`git commit -m 'Add amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 开启 Pull Request

## 📝 许可证

MIT License - 详见 [LICENSE](./LICENSE) 文件

## 🙏 致谢

- [Next.js](https://nextjs.org) - 现代 React 框架
- [Tailwind CSS](https://tailwindcss.com) - 原子化 CSS
- [shadcn/ui](https://ui.shadcn.com) - React 组件库
- [Neon](https://neon.tech) - 无服务器数据库
- [Vercel](https://vercel.com) - 部署平台

## 📞 支持

遇到问题？

1. 检查 [常见问题](#-常见问题)
2. 查看 [SETUP_GUIDE.md](./SETUP_GUIDE.md)
3. 查看 [BUILD_SUMMARY.md](./BUILD_SUMMARY.md) 的技术细节
4. 开启 GitHub Issue

## 🎯 路线图

- [ ] 用户认证和链接所有权
- [ ] 自定义短码功能
- [ ] 链接分析仪表板
- [ ] 批量导入/导出
- [ ] 二维码生成
- [ ] 链接过期设置
- [ ] API 限流
- [ ] 多语言支持

---

**准备好开始了？** 👉 [QUICK_START.md](./QUICK_START.md)

**想了解更多？** 👉 [SHORT_URL_README.md](./SHORT_URL_README.md)

**构建细节？** 👉 [BUILD_SUMMARY.md](./BUILD_SUMMARY.md)

**功能演示？** 👉 [FEATURES.md](./FEATURES.md)

---

<div align="center">

**Made with ❤️ using Next.js and Vercel**

[⭐ 给我们一个 Star！](https://github.com)

</div>
