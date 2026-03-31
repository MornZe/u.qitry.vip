# 短链接系统功能演示

## 用户界面流程

### 📱 首页布局

```
┌─────────────────────────────────────────────────────────┐
│                                                           │
│              短链接生成器                                  │
│    快速将长 URL 转换为易于分享的短链接                      │
│                                                           │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  输入长链接                                               │
│  ┌──────────────────────────────────────────────┬─────┐ │
│  │https://example.com/very/long/url/path...    │ 生成 │ │
│  └──────────────────────────────────────────────┴─────┘ │
│                                                           │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  已生成的链接                                             │
│                                                           │
│  ┌─────────────────────────────────────────────────┐   │
│  │ [abc12]  5 次点击                               │   │
│  │ https://example.com/very/long/url/path         │   │
│  │ 2024-01-01 12:00                               │   │
│  │                                                 │   │
│  │ [ 复制链接 ] [ 打开 ] [ 删除 ]                   │   │
│  └─────────────────────────────────────────────────┘   │
│                                                           │
│  ┌─────────────────────────────────────────────────┐   │
│  │ [xyz98]  2 次点击                               │   │
│  │ https://another-long-url.com/path              │   │
│  │ 2024-01-01 11:30                               │   │
│  │                                                 │   │
│  │ [ 复制链接 ] [ 打开 ] [ 删除 ]                   │   │
│  └─────────────────────────────────────────────────┘   │
│                                                           │
└─────────────────────────────────────────────────────────┘
```

---

## 功能演示场景

### 场景 1️⃣：生成短链接

**用户操作**：
1. 在输入框粘贴长 URL：
   ```
   https://www.github.com/vercel/next.js/blob/canary/contributing.md?tab=readme-ov-file#quick-start
   ```

2. 点击"生成"按钮

3. 系统响应：
   ```
   已生成的短链接：
   http://localhost:3000/aBc1D
   
   短码：aBc1D
   ```

4. 点击"复制链接"按钮，链接复制到剪贴板

---

### 场景 2️⃣：分享短链接

**分享过程**：
1. 用户复制生成的短链接：`http://example.com/aBc1D`
2. 在 Twitter/微信/邮件中分享
3. 接收者点击链接
4. 自动重定向到原始长 URL
5. 系统自动记录 1 次点击

**结果**：
```
┌─────────────────────────────┐
│ [aBc1D]  1 次点击           │  ← 从 0 更新为 1
│ https://github.com/...      │
└─────────────────────────────┘
```

---

### 场景 3️⃣：管理链接

**操作选项**：

#### 复制链接
```
点击 [ 复制链接 ]
  ↓
链接复制到剪贴板
  ↓
"复制成功"提示（内部处理）
```

#### 打开链接
```
点击 [ 打开 ]
  ↓
在新标签页打开短链接
  ↓
自动重定向到原始 URL
```

#### 删除链接
```
点击 [ 删除 ]
  ↓
确认对话框："确认删除此短链接吗？"
  ↓
点击确认
  ↓
从列表中移除
  ↓
数据库中删除记录
```

---

## API 交互流程

### 创建短链接

**请求**：
```http
POST /api/short-links
Content-Type: application/json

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

**处理步骤**：
1. ✅ 验证 URL 格式
2. ✅ 规范化 URL（添加 https://）
3. ✅ 生成随机 5 字符短码
4. ✅ 检查短码是否已存在
5. ✅ 保存到数据库
6. ✅ 返回短链接

---

### 访问短链接

**请求**：
```http
GET /abc12
```

**处理步骤**：
1. ✅ 提取短码
2. ✅ 查询数据库
3. ✅ 如果存在：
   - 增加点击计数
   - 重定向到原始 URL (301)
4. ✅ 如果不存在：
   - 返回 404 错误

**响应**：
```http
HTTP/1.1 301 Moved Permanently
Location: https://example.com/very/long/url/path
```

---

### 获取链接列表

**请求**：
```http
GET /api/short-links
```

**响应**：
```json
[
  {
    "shortCode": "abc12",
    "originalUrl": "https://example.com/very/long/url/path",
    "clicks": 5,
    "createdAt": "2024-01-01T12:00:00.000Z"
  },
  {
    "shortCode": "xyz98",
    "originalUrl": "https://another-url.com",
    "clicks": 2,
    "createdAt": "2024-01-01T11:30:00.000Z"
  }
]
```

---

### 删除短链接

**请求**：
```http
DELETE /api/short-links
Content-Type: application/json

{
  "shortCode": "abc12"
}
```

**响应**：
```json
{
  "success": true
}
```

---

## 数据模型

### short_links 表结构

```sql
CREATE TABLE short_links (
  id BIGSERIAL PRIMARY KEY,
  short_code VARCHAR(10) UNIQUE NOT NULL,
  original_url TEXT NOT NULL,
  clicks BIGINT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 示例数据

```
id   │ short_code │ original_url                          │ clicks │ created_at
─────┼────────────┼──────────────────────────────────────┼────────┼──────────────────
  1  │ abc12      │ https://example.com/very/long/...   │   5    │ 2024-01-01 12:00
  2  │ xyz98      │ https://github.com/vercel/next.js    │   2    │ 2024-01-01 11:30
  3  │ DeF34      │ https://react.dev                    │   0    │ 2024-01-01 10:15
```

---

## 用户交互流

### 完整的用户旅程

```
用户访问应用
    ↓
看到首页和输入表单
    ↓
输入长 URL（或粘贴）
    ↓
点击"生成"按钮
    ↓
[加载中...] 显示
    ↓
生成短链接并显示
    ↓
点击"复制链接"
    ↓
复制成功，可以分享
    ↓
┌─ 场景 A：继续生成 ──→ 返回第 3 步
├─ 场景 B：查看列表 ──→ 向下滚动查看已生成的链接
└─ 场景 C：管理链接 ──→ 复制/打开/删除
```

---

## 响应式设计

### 桌面版 (1024px+)
```
完整的两列布局
- 左侧：表单和操作
- 右侧：链接列表
```

### 平板版 (768px)
```
单列布局
- 表单在顶部
- 列表在下方
```

### 手机版 (< 768px)
```
完整移动端优化
- 大触摸按钮
- 垂直排列
- 可滚动内容
```

---

## 错误处理

### 1️⃣ URL 验证错误

**场景**：用户输入无效 URL
```
输入：invalid url 123
↓
错误信息：invalid URL
```

### 2️⃣ 数据库连接错误

**场景**：数据库不可用
```
响应：创建失败
错误：数据库连接超时
```

### 3️⃣ 短码不存在

**场景**：访问已删除的短链接
```
GET /invalidCode
↓
响应：404 Not Found
```

---

## 性能优化

### 缓存策略
- 使用 SWR 缓存链接列表
- 避免不必要的 API 调用
- 自动后台重新验证

### 数据库优化
- 短码字段有唯一索引
- created_at 字段有索引
- 查询使用参数化语句

### 前端优化
- React 18 自动批处理
- 条件渲染避免不必要的 DOM 更新
- 图标使用 React 组件

---

## 安全特性

✅ **URL 验证**：检查 URL 格式和协议
✅ **参数化查询**：防止 SQL 注入
✅ **输入清理**：自动规范化 URL
✅ **HTTPS 重定向**：自动添加 HTTPS
✅ **CORS 支持**：适当的跨域请求处理

---

## 扩展示例

### 添加自定义短码

用户可以选择自定义短码：

```
输入长链接：https://example.com
选择短码：mycodes
生成的链接：http://example.com/mycodes
```

### 批量导入

导入 CSV 文件创建多个短链接：

```csv
original_url,custom_code
https://example.com,ex1
https://google.com,g00
```

### 分析仪表板

查看详细统计：

```
链接总数：42
总点击数：158
今日新增：5
热门链接：abc12 (28 clicks)
```

---

这就是短链接系统的完整功能演示！🎉

准备开始使用？阅读 `QUICK_START.md` 或 `SETUP_GUIDE.md`
