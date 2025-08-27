"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { CheckCircle, XCircle, Clock, Info } from "lucide-react"

interface ResponseViewerProps {
  response: {
    status: number
    statusText: string
    headers: Record<string, string>
    data: any
    responseTime: number
  }
}

export function ResponseViewer({ response }: ResponseViewerProps) {
  const isSuccess = response.status >= 200 && response.status < 300
  const StatusIcon = isSuccess ? CheckCircle : XCircle

  return (
    <div className="space-y-4">
      {/* Status and Timing */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <StatusIcon className={`w-4 h-4 ${isSuccess ? "text-green-600" : "text-red-600"}`} />
          <Badge variant={isSuccess ? "default" : "destructive"}>
            {response.status} {response.statusText}
          </Badge>
        </div>
        <div className="flex items-center space-x-1 text-sm text-gray-600">
          <Clock className="w-3 h-3" />
          <span>{response.responseTime}ms</span>
        </div>
      </div>

      {/* Response Headers */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center space-x-2">
            <Info className="w-4 h-4" />
            <span>Response Headers</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-1">
            {Object.entries(response.headers).map(([key, value]) => (
              <div key={key} className="flex justify-between text-xs">
                <span className="text-gray-600 font-medium">{key}:</span>
                <span className="text-gray-900 font-mono">{value}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Separator />

      {/* Response Body */}
      <div>
        <h4 className="text-sm font-medium mb-2">Response Body</h4>
        <pre className="bg-gray-50 p-3 rounded-lg text-xs overflow-x-auto border">
          <code>{JSON.stringify(response.data, null, 2)}</code>
        </pre>
      </div>
    </div>
  )
}
