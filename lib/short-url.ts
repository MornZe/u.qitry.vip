import { neon } from '@neondatabase/serverless'

// 内存存储（演示用）
const memoryStore = new Map<string, { originalUrl: string; clicks: number; createdAt: Date }>()

let sql: any = null
if (process.env.DATABASE_URL) {
  sql = neon(process.env.DATABASE_URL)
}

// 字符集：a-z, A-Z, 1-9（去掉 0 以避免混淆）
const CHARSET = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ123456789'
const SHORT_CODE_LENGTH = 5

const USE_MEMORY = !sql

// 生成随机短码
export function generateShortCode(): string {
  let code = ''
  for (let i = 0; i < SHORT_CODE_LENGTH; i++) {
    code += CHARSET.charAt(Math.floor(Math.random() * CHARSET.length))
  }
  return code
}

// 检查短码是否已存在
export async function isShortCodeExists(shortCode: string): Promise<boolean> {
  const result = await sql`
    SELECT 1 FROM short_links WHERE short_code = ${shortCode} LIMIT 1
  `
  return result.length > 0
}

// 生成唯一的短码（带碰撞检测）
export async function generateUniqueShortCode(maxRetries = 5): Promise<string> {
  for (let i = 0; i < maxRetries; i++) {
    const code = generateShortCode()
    const exists = await isShortCodeExists(code)
    if (!exists) {
      return code
    }
  }
  throw new Error('Failed to generate unique short code after max retries')
}

// 验证 URL 格式
export function isValidUrl(url: string): boolean {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

// 确保 URL 有 protocol
export function normalizeUrl(url: string): string {
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    return 'https://' + url
  }
  return url
}

// 创建短链接
export async function createShortLink(originalUrl: string): Promise<{ shortCode: string; shortUrl: string }> {
  const normalizedUrl = normalizeUrl(originalUrl)
  
  if (!isValidUrl(normalizedUrl)) {
    throw new Error('Invalid URL')
  }

  const shortCode = await generateUniqueShortCode()
  
  await sql`
    INSERT INTO short_links (short_code, original_url, clicks)
    VALUES (${shortCode}, ${normalizedUrl}, 0)
  `

  return {
    shortCode,
    shortUrl: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/${shortCode}`,
  }
}

// 获取短链接信息并记录点击
export async function getShortLinkAndRecordClick(
  shortCode: string
): Promise<{ originalUrl: string; clicks: number } | null> {
  const result = await sql`
    UPDATE short_links 
    SET clicks = clicks + 1 
    WHERE short_code = ${shortCode}
    RETURNING original_url, clicks
  `

  if (result.length === 0) {
    return null
  }

  return {
    originalUrl: result[0].original_url,
    clicks: result[0].clicks,
  }
}

// 获取所有短链接
export async function getAllShortLinks(): Promise<Array<{ shortCode: string; originalUrl: string; clicks: number; createdAt: string }>> {
  const result = await sql`
    SELECT short_code, original_url, clicks, created_at
    FROM short_links
    ORDER BY created_at DESC
  `

  return result.map((row: any) => ({
    shortCode: row.short_code,
    originalUrl: row.original_url,
    clicks: row.clicks,
    createdAt: new Date(row.created_at).toISOString(),
  }))
}

// 删除短链接
export async function deleteShortLink(shortCode: string): Promise<boolean> {
  const result = await sql`
    DELETE FROM short_links
    WHERE short_code = ${shortCode}
  `

  return result.rowCount! > 0
}
