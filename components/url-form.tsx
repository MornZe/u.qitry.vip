'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Copy, Zap } from 'lucide-react'
import { InputGroup } from '@/components/ui/input-group'

interface UrlFormProps {
  onSuccess: () => void
}

export function UrlForm({ onSuccess }: UrlFormProps) {
  const [url, setUrl] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<{ shortCode: string; shortUrl: string } | null>(null)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!url.trim()) {
      setError('请输入一个 URL')
      return
    }

    setIsLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await fetch('/api/short-links', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: url.trim() }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || '创建失败')
      }

      const data = await response.json()
      setResult(data)
      setUrl('')
      onSuccess()
    } catch (err) {
      setError(err instanceof Error ? err.message : '创建短链接失败')
    } finally {
      setIsLoading(false)
    }
  }

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      alert('复制失败')
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="url" className="text-sm font-medium text-foreground">
            输入长链接
          </label>
          <InputGroup>
            <Input
              id="url"
              type="url"
              placeholder="https://example.com/very/long/url/path"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value)
                setError('')
              }}
              disabled={isLoading}
              className="pr-12"
            />
            <Button
              type="submit"
              disabled={isLoading || !url.trim()}
              size="sm"
              className="absolute right-1 top-1/2 -translate-y-1/2"
            >
              {isLoading ? (
                <span className="animate-spin">⚙️</span>
              ) : (
                <>
                  <Zap className="w-4 h-4 mr-2" />
                  生成
                </>
              )}
            </Button>
          </InputGroup>
          {error && <p className="text-sm text-destructive">{error}</p>}
        </div>
      </form>

      {result && (
        <div className="space-y-3 p-4 bg-primary/5 border border-primary/20 rounded-lg">
          <p className="text-sm text-muted-foreground">已生成的短链接：</p>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={result.shortUrl}
              readOnly
              className="flex-1 px-3 py-2 bg-background border border-border rounded-md text-sm font-mono text-foreground"
            />
            <Button
              size="sm"
              variant="outline"
              onClick={() => copyToClipboard(result.shortUrl)}
              className="shrink-0"
            >
              <Copy className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">短码：<span className="font-mono font-bold text-primary">{result.shortCode}</span></p>
        </div>
      )}
    </div>
  )
}
