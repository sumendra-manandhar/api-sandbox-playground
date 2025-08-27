"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ApiPlayground } from "@/components/api-playground"
import { CodeBlock } from "@/components/code-block"
import { Play, Book, Key, Zap } from "lucide-react"

const features = [
  {
    icon: Play,
    title: "Interactive Testing",
    description: "Test APIs with real-time requests and responses",
  },
  {
    icon: Book,
    title: "Code Examples",
    description: "Auto-generated code snippets in multiple languages",
  },
  {
    icon: Key,
    title: "Sandbox Keys",
    description: "Safe testing environment with mock API keys",
  },
  {
    icon: Zap,
    title: "Instant Results",
    description: "See immediate responses and debug information",
  },
]

const quickStartCode = `// ConnectIPS Gateway Integration Example
// Step 1: Initialize payment
const loginResponse = await fetch('/api/sandbox/connectips/loginpage', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded'
  },
  body: new URLSearchParams({
    MERCHANTID: '945',
    APPID: 'MER-945-APP-1',
    TXNID: 'unique-txn-id',
    TXNAMT: '1000',
    REFERENCEID: 'REF-123',
    TOKEN: 'your-security-token'
  })
});

// Step 2: Validate transaction
const validateResponse = await fetch('/api/sandbox/connectips/validatetxn', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Basic ' + btoa('MER-865-APP-1:Abcd@123')
  },
  body: JSON.stringify({
    merchantId: 865,
    appId: 'MER-865-APP-1',
    txnAmt: '1000',
    referenceId: 'REF-123',
    token: 'your-security-token'
  })
});`

export default function HomePage() {
  const [activeTab, setActiveTab] = useState("playground")

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Play className="w-4 h-4 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">ConnectIPS Gateway</h1>
                <p className="text-sm text-gray-500">API Sandbox Playground</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                Sandbox Mode
              </Badge>
              <Button variant="outline" size="sm">
                Get API Key
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-[400px]">
            <TabsTrigger value="playground">Playground</TabsTrigger>
            <TabsTrigger value="docs">Documentation</TabsTrigger>
            <TabsTrigger value="examples">Examples</TabsTrigger>
          </TabsList>

          <TabsContent value="playground" className="space-y-6">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Play className="w-5 h-5 text-blue-600" />
                    <span>API Testing Playground</span>
                  </CardTitle>
                  <CardDescription>
                    Test your API endpoints with real-time requests and responses. All requests are made to sandbox
                    endpoints with mock data.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ApiPlayground />
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="docs" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Getting Started</CardTitle>
                  <CardDescription>Learn how to integrate with our API in minutes</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium">
                        1
                      </div>
                      <div>
                        <h4 className="font-medium">Get API Key</h4>
                        <p className="text-sm text-gray-600">Sign up and get your sandbox API key</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium">
                        2
                      </div>
                      <div>
                        <h4 className="font-medium">Test in Playground</h4>
                        <p className="text-sm text-gray-600">Use our interactive playground to test endpoints</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium">
                        3
                      </div>
                      <div>
                        <h4 className="font-medium">Integrate</h4>
                        <p className="text-sm text-gray-600">Copy generated code and integrate into your app</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Features</CardTitle>
                  <CardDescription>Everything you need to test and integrate</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4">
                    {features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <feature.icon className="w-5 h-5 text-blue-600 mt-0.5" />
                        <div>
                          <h4 className="font-medium text-sm">{feature.title}</h4>
                          <p className="text-xs text-gray-600">{feature.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="examples" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Quick Start Example</CardTitle>
                <CardDescription>Copy and paste this example to get started quickly</CardDescription>
              </CardHeader>
              <CardContent>
                <CodeBlock code={quickStartCode} language="javascript" title="JavaScript Example" />
              </CardContent>
            </Card>

            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Payment Login</CardTitle>
                  <CardDescription>Initialize payment transaction with ConnectIPS</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Endpoint:</span>
                      <code className="bg-gray-100 px-2 py-1 rounded text-xs">POST /connectips/loginpage</code>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Auth Type:</span>
                      <span>None</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Body Format:</span>
                      <span>Form URL Encoded</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Transaction Validation</CardTitle>
                  <CardDescription>Validate and process payment transactions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Endpoint:</span>
                      <code className="bg-gray-100 px-2 py-1 rounded text-xs">POST /connectips/validatetxn</code>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Auth Type:</span>
                      <span>Basic Authentication</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Body Format:</span>
                      <span>JSON</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
