import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()

    const merchantId = formData.get("MERCHANTID")
    const appId = formData.get("APPID")
    const appName = formData.get("APPNAME")
    const txnId = formData.get("TXNID")
    const txnDate = formData.get("TXNDATE")
    const txnCurrency = formData.get("TXNCRNCY")
    const txnAmount = formData.get("TXNAMT")
    const referenceId = formData.get("REFERENCEID")
    const remarks = formData.get("REMARKS")
    const particulars = formData.get("PARTICULARS")
    const token = formData.get("TOKEN")

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 300))

    // Mock validation
    if (!merchantId || !appId || !txnId || !txnAmount || !token) {
      return NextResponse.json(
        {
          status: "FAILED",
          message: "Missing required parameters",
          errorCode: "INVALID_REQUEST",
          timestamp: new Date().toISOString(),
        },
        { status: 400 },
      )
    }

    // Mock successful login response
    const sessionId = `SES_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    const redirectUrl = `https://uat.connectips.com/connectipswebgw/payment?sessionId=${sessionId}`

    return NextResponse.json(
      {
        status: "SUCCESS",
        message: "Transaction initiated successfully",
        data: {
          sessionId: sessionId,
          merchantId: merchantId,
          appId: appId,
          txnId: txnId,
          txnAmount: txnAmount,
          txnCurrency: txnCurrency,
          referenceId: referenceId,
          redirectUrl: redirectUrl,
          expiryTime: new Date(Date.now() + 15 * 60 * 1000).toISOString(), // 15 minutes
        },
        timestamp: new Date().toISOString(),
      },
      {
        headers: {
          "X-ConnectIPS-RequestID": `req_${Date.now()}`,
          "X-ConnectIPS-Version": "2.1.0",
          "Set-Cookie": `CONNECTIPS_SESSION=${sessionId}; Path=/; HttpOnly; Secure`,
        },
      },
    )
  } catch (error) {
    return NextResponse.json(
      {
        status: "ERROR",
        message: "Internal server error occurred",
        errorCode: "SYSTEM_ERROR",
        timestamp: new Date().toISOString(),
      },
      { status: 500 },
    )
  }
}
