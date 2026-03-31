# 快速开始指南

## 30 秒部署

### 1️⃣ 添加环境变量
进入 Vercel Settings → Vars，添加：
```
DATABASE_URL = your_neon_connection_string
```

### 2️⃣ 初始化数据库
在 Neon SQL Editor 执行：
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

### 3️⃣ 部署
推送到 GitHub，Vercel 自动部署！🚀

---

## 本地开发

```bash
# 克隆项目
git clone <repo>
cd <project>

# 安装依赖
pnpm install

# 设置环境变量
echo "DATABASE_URL=postgresql://..." > .env.local

# 运行开发服务器
pnpm dev

# 访问 http://localhost:3000
```

---

## 功能速览

### 创建短链接
```bash
curl -X POST http://localhost:3000/api/short-links \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com/very/long/url"}'

# 返回：
# {
#   "shortCode": "abc12",
#   "shortUrl": "http://localhost:3000/abc12"
# }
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

### 重定向
访问 `http://localhost:3000/abc12` → 自动重定向到原始 URL

---

## UI 使用

### 生成短链接
1. 在输入框输入长 URL
2. 点击"生成"按钮
3. 复制生成的短链接

### 管理链接
- **复制链接**：一键复制短链接
- **打开**：在新标签页打开链接
- **删除**：永久删除短链接

---

## 文件导航

| 文件 | 用途 |
|------|------|
| `lib/short-url.ts` | 核心业务逻辑 |
| `app/page.tsx` | 主页面 |
| `app/api/short-links/route.ts` | API 路由 |
| `app/[shortCode]/route.ts` | 重定向路由 |
| `components/url-form.tsx` | URL 输入表单 |
| `components/short-links-list.tsx` | 链接列表 |

---

## 常见问题

**Q: 如何自定义短码？**
A: 修改 `lib/short-url.ts` 中的 `generateShortCode()` 函数

**Q: 如何改变短码长度？**
A: 修改 `SHORT_CODE_LENGTH` 常数（当前为 5）

**Q: 如何添加用户认证？**
A: 使用 Auth.js 或 Supabase Auth，为表添加 `user_id` 字段

**Q: 数据库连接失败？**
A: 检查 `DATABASE_URL` 是否正确设置，并确保 Neon 数据库可访问

---

## 性能指标

- 生成短链接：<100ms
- 重定向：<50ms
- 获取列表：<200ms（取决于数据量）

---

## 部署清单

- [ ] Neon 数据库已创建
- [ ] `DATABASE_URL` 已添加到 Vercel
- [ ] 数据库表已初始化
- [ ] 代码已推送到 GitHub
- [ ] Vercel 部署完成
- [ ] 测试短链接生成和重定向

---

## 下一步

1. 📖 阅读 `SHORT_URL_README.md` 了解完整功能
2. 🔧 查看 `SETUP_GUIDE.md` 获取详细配置说明
3. 📋 参考 `BUILD_SUMMARY.md` 了解技术架构

---

**准备好了？** 开始使用你的短链接系统吧！ 🚀
