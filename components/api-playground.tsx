"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { CodeBlock } from "@/components/code-block"
import { ResponseViewer } from "@/components/response-viewer"
import { Send, Copy, Settings, Loader2 } from "lucide-react"
import { toast } from "@/hooks/use-toast"

const endpoints = [
  {
    id: "login",
    method: "POST",
    path: "/api/sandbox/connectips/loginpage",
    name: "ConnectIPS Login",
    description: "Initialize payment transaction with ConnectIPS Gateway",
    authType: "none",
    bodyType: "form",
    params: [
      { name: "MERCHANTID", type: "string", required: true, description: "Merchant ID", defaultValue: "945" },
      { name: "APPID", type: "string", required: true, description: "Application ID", defaultValue: "MER-945-APP-1" },
      {
        name: "APPNAME",
        type: "string",
        required: true,
        description: "Application Name",
        defaultValue: "Deep Algo Pvt Ltd",
      },
      {
        name: "TXNID",
        type: "string",
        required: true,
        description: "Transaction ID",
        defaultValue: "e99VMSBQbNgHtyPOfs",
      },
      {
        name: "TXNDATE",
        type: "string",
        required: true,
        description: "Transaction Date (DD-MM-YYYY)",
        defaultValue: "12-10-2022",
      },
      { name: "TXNCRNCY", type: "string", required: true, description: "Transaction Currency", defaultValue: "NPR" },
      { name: "TXNAMT", type: "string", required: true, description: "Transaction Amount", defaultValue: "56500" },
      { name: "REFERENCEID", type: "string", required: true, description: "Reference ID", defaultValue: "22BAS01" },
      {
        name: "REMARKS",
        type: "string",
        required: true,
        description: "Transaction Remarks",
        defaultValue: "Sharebigya Basic Plan",
      },
      {
        name: "PARTICULARS",
        type: "string",
        required: true,
        description: "Transaction Particulars",
        defaultValue: "Sharebigya Basic Plan",
      },
      {
        name: "TOKEN",
        type: "string",
        required: true,
        description: "Security Token",
        defaultValue:
          "0PnPx+Ws9q98H0BkoU94oNzC7k9uQOvJJny8c1yooIoF0SQuhkDMRqekxrXKjQWkh9EhE0VNFYcCAqqSQU4FsNnGNj5QaFgVK928IsaO9i+XKUQuogagKIacmCWZzMS9bsSzmSm3Cyoq79AtmBmjmE7ULzPlsYsfAk5FolwALQQ=",
      },
    ],
  },
  {
    id: "validatetxn",
    method: "POST",
    path: "/api/sandbox/connectips/validatetxn",
    name: "Validate Transaction",
    description: "Validate transaction with ConnectIPS Gateway",
    authType: "basic",
    bodyType: "json",
    params: [
      { name: "merchantId", type: "number", required: true, description: "Merchant ID", defaultValue: "865" },
      { name: "appId", type: "string", required: true, description: "Application ID", defaultValue: "MER-865-APP-1" },
      { name: "txnAmt", type: "string", required: true, description: "Transaction Amount", defaultValue: "500" },
      { name: "referenceId", type: "string", required: true, description: "Reference ID", defaultValue: "TXN-AGA926" },
      {
        name: "token",
        type: "string",
        required: true,
        description: "Security Token",
        defaultValue:
          "uh9V7Zv4QgGzMJFaKPPVOw5C//jgl5TSeeBkdJeUrJPC4AM5TIz56e100K8NvX162pSVB8XQQQqaC7qa8awsrzS5bZ/+Jvin1lAPkMEiqdaIuk1wHMzLHfiBtJXxWhfop3vtaRqbp4fxV+coCbiagA1wznK+Oo5rYEYcVdvTqTZc=",
      },
    ],
  },
  {
    id: "gettxndetail",
    method: "POST",
    path: "/api/sandbox/connectips/gettxndetail",
    name: "Get Transaction Detail",
    description: "Retrieve transaction details from ConnectIPS Gateway",
    authType: "basic",
    bodyType: "json",
    params: [
      { name: "merchantId", type: "number", required: true, description: "Merchant ID", defaultValue: "456" },
      { name: "appId", type: "string", required: true, description: "Application ID", defaultValue: "MER-456-APP-1" },
      {
        name: "referenceId",
        type: "string",
        required: true,
        description: "Reference ID",
        defaultValue: "5efce48e-e2021421",
      },
      { name: "txnAmt", type: "string", required: true, description: "Transaction Amount", defaultValue: "1000" },
      {
        name: "token",
        type: "string",
        required: true,
        description: "Security Token",
        defaultValue:
          "aaRLNS/aJFvUtU41L0Rw1kWaLkPS1icm/8yPusrxqPnO1PFkUfK8paqLL1wnvtmZdDxGINdMxPuhXN3n6piqPrcfiav12uBCOQWabAICZRumxU0kANS8GzxBFkuu9ThPsobe7/tgqXImR3qiVLl2BsdADXZXW63mPekHmPDpI4g=",
      },
    ],
  },
]

export function ApiPlayground() {
  const [selectedEndpoint, setSelectedEndpoint] = useState(endpoints[0])
  const [params, setParams] = useState<Record<string, string>>({})
  const [headers, setHeaders] = useState<Record<string, string>>({
    "Content-Type": "application/json",
  })
  const [basicAuth, setBasicAuth] = useState({ username: "", password: "" })
  const [response, setResponse] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState("request")

  const handleParamChange = (name: string, value: string) => {
    setParams((prev) => ({ ...prev, [name]: value }))
  }

  const handleHeaderChange = (name: string, value: string) => {
    setHeaders((prev) => ({ ...prev, [name]: value }))
  }

 const generateCurlCommand = () => {
  const endpoint = selectedEndpoint;
  const origin = typeof window !== "undefined" ? window.location.origin : "https://api.example.com";

  let curl = `curl -X ${endpoint.method} '${origin}${endpoint.path}'`;

  // Add basic auth if required
  if (endpoint.authType === "basic" && basicAuth.username && basicAuth.password) {
    curl += ` \\\n  -u '${basicAuth.username}:${basicAuth.password}'`;
  }

  // Add headers
  Object.entries(headers).forEach(([key, value]) => {
    if (value) {
      curl += ` \\\n  -H '${key}: ${value}'`;
    }
  });

  // Add body for POST requests
  if (endpoint.method === "POST" && Object.keys(params).length > 0) {
    if (endpoint.bodyType === "form") {
      const formData = Object.entries(params)
        .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
        .join("&");
      curl += ` \\\n  -d '${formData}'`;
    } else {
      const body = JSON.stringify(params, null, 2).replace(/'/g, "\\'"); // escape single quotes
      curl += ` \\\n  -d '${body}'`;
    }
  }

  return curl;
};


  const generateJavaScriptCode = () => {
    const endpoint = selectedEndpoint
    let code = `const response = await fetch('${endpoint.path}', {\n  method: '${endpoint.method}'`

    // Add headers
    const requestHeaders = { ...headers }

    if (endpoint.authType === "basic" && basicAuth.username && basicAuth.password) {
      const credentials = btoa(`${basicAuth.username}:${basicAuth.password}`)
      requestHeaders["Authorization"] = `Basic ${credentials}`
    }

    if (endpoint.bodyType === "form") {
      requestHeaders["Content-Type"] = "application/x-www-form-urlencoded"
    }

    if (Object.keys(requestHeaders).length > 0) {
      code += ",\n  headers: {\n"
      Object.entries(requestHeaders).forEach(([key, value]) => {
        if (value) {
          code += `    '${key}': '${value}',\n`
        }
      })
      code += "  }"
    }

    if (endpoint.method === "POST" && Object.keys(params).length > 0) {
      if (endpoint.bodyType === "form") {
        code += ",\n  body: new URLSearchParams({\n"
        Object.entries(params).forEach(([key, value]) => {
          code += `    '${key}': '${value}',\n`
        })
        code += "  })"
      } else {
        code += ",\n  body: JSON.stringify(" + JSON.stringify(params, null, 4) + ")"
      }
    }

    code += "\n});\n\nconst data = await response.json();\nconsole.log(data);"
    return code
  }

  const sendRequest = async () => {
    setLoading(true)
    setActiveTab("response")

    try {
      const url = selectedEndpoint.path
      const requestHeaders = { ...headers }

      const options: RequestInit = {
        method: selectedEndpoint.method,
      }

      // Handle authentication
      if (selectedEndpoint.authType === "basic" && basicAuth.username && basicAuth.password) {
        const credentials = btoa(`${basicAuth.username}:${basicAuth.password}`)
        requestHeaders["Authorization"] = `Basic ${credentials}`
      }

      // Handle body format
      if (selectedEndpoint.method === "POST" && Object.keys(params).length > 0) {
        if (selectedEndpoint.bodyType === "form") {
          requestHeaders["Content-Type"] = "application/x-www-form-urlencoded"
          const formData = new URLSearchParams()
          Object.entries(params).forEach(([key, value]) => {
            formData.append(key, value)
          })
          options.body = formData
        } else {
          requestHeaders["Content-Type"] = "application/json"
          options.body = JSON.stringify(params)
        }
      }

      options.headers = requestHeaders

      const startTime = Date.now()
      const res = await fetch(url, options)
      const endTime = Date.now()
      const data = await res.json()

      setResponse({
        status: res.status,
        statusText: res.statusText,
        headers: Object.fromEntries(res.headers.entries()),
        data: data,
        responseTime: endTime - startTime,
      })
    } catch (error) {
      setResponse({
        status: 0,
        statusText: "Network Error",
        headers: {},
        data: { error: "Failed to send request" },
        responseTime: 0,
      })
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast({
      title: "Copied to clipboard",
      description: "Code snippet has been copied to your clipboard.",
    })
  }

  return (
    <div className="space-y-6">
      {/* Endpoint Selection */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Select API Endpoint</h3>
          <Badge variant="outline" className="text-xs">
            Sandbox Environment
          </Badge>
        </div>

        <Select
          value={selectedEndpoint.id}
          onValueChange={(value) => {
            const endpoint = endpoints.find((e) => e.id === value)
            if (endpoint) {
              setSelectedEndpoint(endpoint)
              const defaultParams: Record<string, string> = {}
              endpoint.params.forEach((param) => {
                if (param.defaultValue) {
                  defaultParams[param.name] = param.defaultValue
                }
              })
              setParams(defaultParams)

              // Set default basic auth for ConnectIPS endpoints
              if (endpoint.authType === "basic") {
                if (endpoint.id === "validatetxn") {
                  setBasicAuth({ username: "MER-865-APP-1", password: "Abcd@123" })
                } else if (endpoint.id === "gettxndetail") {
                  setBasicAuth({ username: "MER-456-APP-1", password: "Abcd@123" })
                }
              }
              setResponse(null)
            }
          }}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {endpoints.map((endpoint) => (
              <SelectItem key={endpoint.id} value={endpoint.id}>
                <div className="flex items-center space-x-2">
                  <Badge variant={endpoint.method === "GET" ? "secondary" : "default"} className="text-xs">
                    {endpoint.method}
                  </Badge>
                  <span>{endpoint.name}</span>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Card className="border-l-4 border-l-blue-500">
          <CardContent className="pt-4">
            <div className="flex items-center space-x-2 mb-2">
              <Badge variant={selectedEndpoint.method === "GET" ? "secondary" : "default"}>
                {selectedEndpoint.method}
              </Badge>
              <code className="text-sm bg-gray-100 px-2 py-1 rounded">{selectedEndpoint.path}</code>
            </div>
            <p className="text-sm text-gray-600">{selectedEndpoint.description}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Request Configuration */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Settings className="w-4 h-4" />
              <span>Request Configuration</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Parameters */}
            <div className="space-y-3">
              <Label className="text-sm font-medium">Parameters</Label>
              {selectedEndpoint.params.map((param) => (
                <div key={param.name} className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <Label htmlFor={param.name} className="text-xs">
                      {param.name}
                    </Label>
                    {param.required && (
                      <Badge variant="destructive" className="text-xs px-1 py-0">
                        Required
                      </Badge>
                    )}
                  </div>
                  <Input
                    id={param.name}
                    type={param.type === "number" ? "number" : "text"}
                    placeholder={param.description}
                    value={params[param.name] || param.defaultValue || ""}
                    onChange={(e) => handleParamChange(param.name, e.target.value)}
                    className="text-sm"
                  />
                </div>
              ))}
            </div>

            {/* Headers */}
            <div className="space-y-3">
              <Label className="text-sm font-medium">Headers</Label>
              {Object.entries(headers).map(([key, value]) => (
                <div key={key} className="grid grid-cols-2 gap-2">
                  <Input value={key} readOnly className="text-xs bg-gray-50" />
                  <Input value={value} onChange={(e) => handleHeaderChange(key, e.target.value)} className="text-xs" />
                </div>
              ))}
            </div>

            {/* Basic Auth Configuration */}
            {selectedEndpoint.authType === "basic" && (
              <div className="space-y-3">
                <Label className="text-sm font-medium">Basic Authentication</Label>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label htmlFor="username" className="text-xs">
                      Username
                    </Label>
                    <Input
                      id="username"
                      placeholder="Username"
                      value={basicAuth.username}
                      onChange={(e) => setBasicAuth((prev) => ({ ...prev, username: e.target.value }))}
                      className="text-sm"
                    />
                  </div>
                  <div>
                    <Label htmlFor="password" className="text-xs">
                      Password
                    </Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="Password"
                      value={basicAuth.password}
                      onChange={(e) => setBasicAuth((prev) => ({ ...prev, password: e.target.value }))}
                      className="text-sm"
                    />
                  </div>
                </div>
              </div>
            )}

            <Button onClick={sendRequest} disabled={loading} className="w-full">
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Send Request
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Response and Code */}
        <Card>
          <CardHeader>
            <CardTitle>Response & Code</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="request">Code</TabsTrigger>
                <TabsTrigger value="curl">cURL</TabsTrigger>
                <TabsTrigger value="response">Response</TabsTrigger>
              </TabsList>

              <TabsContent value="request" className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium">JavaScript</Label>
                  <Button variant="outline" size="sm" onClick={() => copyToClipboard(generateJavaScriptCode())}>
                    <Copy className="w-3 h-3 mr-1" />
                    Copy
                  </Button>
                </div>
                <CodeBlock code={generateJavaScriptCode()} language="javascript" />
              </TabsContent>

              <TabsContent value="curl" className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium">cURL Command</Label>
                  <Button variant="outline" size="sm" onClick={() => copyToClipboard(generateCurlCommand())}>
                    <Copy className="w-3 h-3 mr-1" />
                    Copy
                  </Button>
                </div>
                <CodeBlock code={generateCurlCommand()} language="bash" />
              </TabsContent>

              <TabsContent value="response">
                {response ? (
                  <ResponseViewer response={response} />
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <Send className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">Send a request to see the response</p>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
