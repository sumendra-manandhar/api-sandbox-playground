"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Copy, Check } from "lucide-react"

interface CodeBlockProps {
  code: string
  language: string
  title?: string
}

export function CodeBlock({ code, language, title }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="relative">
      {title && (
        <div className="flex items-center justify-between bg-gray-100 px-4 py-2 rounded-t-lg border">
          <span className="text-sm font-medium text-gray-700">{title}</span>
          <Button variant="ghost" size="sm" onClick={copyToClipboard} className="h-6 px-2">
            {copied ? <Check className="w-3 h-3 text-green-600" /> : <Copy className="w-3 h-3" />}
          </Button>
        </div>
      )}
      <div className="relative">
        <pre
          className={`bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm ${title ? "rounded-t-none" : ""}`}
        >
          <code className={`language-${language}`}>{code}</code>
        </pre>
        {!title && (
          <Button
            variant="ghost"
            size="sm"
            onClick={copyToClipboard}
            className="absolute top-2 right-2 h-6 px-2 bg-gray-800 hover:bg-gray-700 text-gray-300"
          >
            {copied ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3" />}
          </Button>
        )}
      </div>
    </div>
  )
}
