'use client'

import { useState } from 'react'
import useSWR, { mutate } from 'swr'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Copy, Trash2, ExternalLink, Loader } from 'lucide-react'
import { UrlForm } from '@/components/url-form'
import { ShortLinksList } from '@/components/short-links-list'

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function Home() {
  const { data: links = [], isLoading, error } = useSWR('/api/short-links', fetcher, {
    revalidateOnFocus: false,
  })

  const handleLinkCreated = () => {
    mutate('/api/short-links')
  }

  const handleLinkDeleted = () => {
    mutate('/api/short-links')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/30">
      <main className="max-w-4xl mx-auto px-4 py-16">
        {/* 头部 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">短链接生成器</h1>
          <p className="text-lg text-muted-foreground">快速将长 URL 转换为易于分享的短链接</p>
        </div>

        {/* 创建表单 */}
        <div className="mb-12">
          <Card className="p-8 shadow-sm border border-border">
            <UrlForm onSuccess={handleLinkCreated} />
          </Card>
        </div>

        {/* 短链接列表 */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-6">已生成的链接</h2>
          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader className="w-8 h-8 text-primary animate-spin" />
            </div>
          ) : error ? (
            <Card className="p-8 text-center bg-destructive/5 border border-destructive/20">
              <p className="text-destructive">加载链接列表失败</p>
            </Card>
          ) : links.length === 0 ? (
            <Card className="p-8 text-center border border-border">
              <p className="text-muted-foreground">还没有生成任何短链接</p>
            </Card>
          ) : (
            <ShortLinksList links={links} onDeleted={handleLinkDeleted} />
          )}
        </div>
      </main>
    </div>
  )
}
