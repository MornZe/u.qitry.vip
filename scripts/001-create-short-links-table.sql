-- 创建短链接表
CREATE TABLE IF NOT EXISTS short_links (
  id SERIAL PRIMARY KEY,
  short_code VARCHAR(10) UNIQUE NOT NULL,
  original_url TEXT NOT NULL,
  clicks INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 为 short_code 创建索引以加速查询
CREATE INDEX IF NOT EXISTS idx_short_links_short_code ON short_links(short_code);
