import { NextRequest, NextResponse } from 'next/server'
import { getShortLinkAndRecordClick } from '@/lib/short-url'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ shortCode: string }> }
) {
  try {
    const { shortCode } = await params
    
    const link = await getShortLinkAndRecordClick(shortCode)

    if (!link) {
      return NextResponse.json({ error: '短链接不存在' }, { status: 404 })
    }

    // 重定向到原始 URL
    return NextResponse.redirect(link.originalUrl, { status: 301 })
  } catch (error: any) {
    console.error('重定向失败:', error)
    return NextResponse.json(
      { error: error.message || '重定向失败' },
      { status: 500 }
    )
  }
}
