'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Copy, Trash2, ExternalLink, Loader } from 'lucide-react'

interface Link {
  shortCode: string
  originalUrl: string
  clicks: number
  createdAt: string
}

interface ShortLinksListProps {
  links: Link[]
  onDeleted: () => void
}

export function ShortLinksList({ links, onDeleted }: ShortLinksListProps) {
  const [deletingCode, setDeletingCode] = useState<string | null>(null)

  const handleDelete = async (shortCode: string) => {
    if (!confirm('确认删除此短链接吗？')) return

    setDeletingCode(shortCode)
    try {
      const response = await fetch('/api/short-links', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ shortCode }),
      })

      if (!response.ok) {
        throw new Error('删除失败')
      }

      onDeleted()
    } catch (error) {
      alert(error instanceof Error ? error.message : '删除失败')
    } finally {
      setDeletingCode(null)
    }
  }

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      alert('复制失败')
    }
  }

  const getShortUrl = (shortCode: string) => {
    const baseUrl = typeof window !== 'undefined' ? window.location.origin : process.env.NEXT_PUBLIC_BASE_URL
    return `${baseUrl}/${shortCode}`
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div className="grid gap-4">
      {links.map((link) => {
        const shortUrl = getShortUrl(link.shortCode)
        return (
          <Card key={link.shortCode} className="p-4 border border-border hover:shadow-sm transition-shadow">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <code className="px-2 py-1 bg-primary/10 text-primary rounded font-mono text-sm font-bold">
                      {link.shortCode}
                    </code>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {link.clicks} 次点击
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground truncate" title={link.originalUrl}>
                    {link.originalUrl}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {formatDate(link.createdAt)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => copyToClipboard(shortUrl)}
                  className="text-xs"
                >
                  <Copy className="w-3 h-3 mr-1" />
                  复制链接
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  asChild
                >
                  <a href={shortUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-3 h-3 mr-1" />
                    打开
                  </a>
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleDelete(link.shortCode)}
                  disabled={deletingCode === link.shortCode}
                  className="text-destructive hover:text-destructive hover:bg-destructive/10"
                >
                  {deletingCode === link.shortCode ? (
                    <Loader className="w-3 h-3 mr-1 animate-spin" />
                  ) : (
                    <Trash2 className="w-3 h-3 mr-1" />
                  )}
                  删除
                </Button>
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
