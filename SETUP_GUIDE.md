# 短链接系统设置指南

## 第一步：连接 Neon 数据库

### 在 Vercel 中：

1. 打开你的项目
2. 点击右上角的 **Settings**（设置）按钮
3. 选择 **Vars** 标签
4. 添加一个新的环境变量：
   - **Key**: `DATABASE_URL`
   - **Value**: 你的 Neon PostgreSQL 连接字符串
     ```
     postgresql://[user]:[password]@[host]/[database]
     ```

> 如果你还没有 Neon 数据库，从 Settings 中的集成部分连接 Neon。

## 第二步：初始化数据库

在你的 Neon 数据库中执行以下 SQL 脚本：

```sql
-- 创建短链接表
CREATE TABLE IF NOT EXISTS short_links (
  id BIGSERIAL PRIMARY KEY,
  short_code VARCHAR(10) UNIQUE NOT NULL,
  original_url TEXT NOT NULL,
  clicks BIGINT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 创建索引以提高查询性能
CREATE INDEX IF NOT EXISTS idx_short_code ON short_links(short_code);
CREATE INDEX IF NOT EXISTS idx_created_at ON short_links(created_at);
```

### 执行方法：

1. 登录到 Neon 控制面板
2. 选择你的项目和数据库
3. 打开 SQL Editor
4. 粘贴上述 SQL
5. 执行查询

## 第三步：本地开发（可选）

如果要在本地开发，需要设置本地环境变量：

```bash
# 在项目根目录创建 .env.local 文件
echo "DATABASE_URL=postgresql://[user]:[password]@[host]/[database]" > .env.local
```

然后运行：

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev
```

访问 [http://localhost:3000](http://localhost:3000)

## 第四步：部署到 Vercel

1. **推送到 GitHub**：
   ```bash
   git add .
   git commit -m "Initial short URL system"
   git push origin main
   ```

2. **在 Vercel 中部署**：
   - 如果还没有连接，点击 "Connect Git Repository"
   - 选择包含此项目的仓库
   - Vercel 会自动检测 Next.js 项目
   - 确认环境变量已设置
   - 点击 "Deploy"

3. **设置自定义域名**（可选）：
   - 在 Settings > Domains 中添加你的域名
   - 按照说明更新 DNS 记录

## 第五步：（可选）配置短链接基础 URL

为了让复制的短链接使用正确的域名，设置 `NEXT_PUBLIC_BASE_URL`：

```
NEXT_PUBLIC_BASE_URL=https://yourdomain.com
```

如果没有设置，短链接会使用 `http://localhost:3000`（本地）或 Vercel 提供的域名。

## 常见问题

### Q: 数据库连接失败

**A**: 
- 确认 `DATABASE_URL` 环境变量已设置
- 检查数据库连接字符串格式是否正确
- 确保 Neon 数据库已启动且可访问
- 检查防火墙/网络规则

### Q: 表创建失败

**A**:
- 确保你有正确的数据库权限
- 检查 SQL 语法是否正确
- 尝试在 Neon SQL Editor 中直接执行 SQL

### Q: 短链接重定向不工作

**A**:
- 确保数据库中有数据
- 检查短码是否正确输入
- 查看浏览器控制台是否有错误信息

### Q: 生成短链接很慢

**A**:
- 这通常是数据库查询延迟
- 如果持续发生，检查 Neon 数据库的健康状态
- 考虑增加数据库连接池大小

## 环境变量列表

| 变量名 | 必需 | 描述 |
|--------|------|------|
| `DATABASE_URL` | 是 | Neon PostgreSQL 连接字符串 |
| `NEXT_PUBLIC_BASE_URL` | 否 | 短链接的基础 URL，用于生成完整链接 |

## 测试应用

1. 访问应用主页
2. 在输入框中输入一个长 URL，例如：
   ```
   https://www.example.com/very/long/url/path/with/many/parameters?param1=value1&param2=value2
   ```
3. 点击"生成"按钮
4. 应该看到生成的短链接和短码
5. 点击"复制链接"
6. 在新标签页中打开短链接，应该重定向到原始 URL

## 性能优化建议

1. **添加缓存**：使用 Redis 缓存热点短链接
2. **数据库优化**：定期清理过期链接
3. **CDN**：配置 Vercel Edge Network 以加快重定向速度

## 安全建议

1. 定期检查数据库中是否有恶意 URL
2. 考虑添加链接过期时间
3. 实现 API 速率限制以防止滥用
4. 添加用户认证以管理链接所有权

---

需要帮助？检查 `SHORT_URL_README.md` 了解更多信息。
