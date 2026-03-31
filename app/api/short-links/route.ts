import { NextRequest, NextResponse } from 'next/server'
import { createShortLink, getAllShortLinks, deleteShortLink } from '@/lib/short-url'

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json()

    if (!url || typeof url !== 'string') {
      return NextResponse.json({ error: '需要提供 URL' }, { status: 400 })
    }

    const result = await createShortLink(url)
    return NextResponse.json(result, { status: 201 })
  } catch (error: any) {
    console.error('创建短链接失败:', error)
    return NextResponse.json(
      { error: error.message || '创建失败' },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    const links = await getAllShortLinks()
    return NextResponse.json(links)
  } catch (error: any) {
    console.error('获取短链接列表失败:', error)
    return NextResponse.json(
      { error: error.message || '获取失败' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { shortCode } = await request.json()

    if (!shortCode || typeof shortCode !== 'string') {
      return NextResponse.json({ error: '需要提供短码' }, { status: 400 })
    }

    const success = await deleteShortLink(shortCode)
    if (!success) {
      return NextResponse.json({ error: '短码不存在' }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error('删除短链接失败:', error)
    return NextResponse.json(
      { error: error.message || '删除失败' },
      { status: 500 }
    )
  }
}
