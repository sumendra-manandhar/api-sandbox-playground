import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    // Check basic auth
    const authHeader = request.headers.get("authorization")
    if (!authHeader || !authHeader.startsWith("Basic ")) {
      return NextResponse.json(
        {
          status: "FAILED",
          message: "Authentication required",
          errorCode: "UNAUTHORIZED",
          timestamp: new Date().toISOString(),
        },
        { status: 401 },
      )
    }

    const body = await request.json()
    const { merchantId, appId, txnAmt, referenceId, token } = body

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 250))

    // Mock validation
    if (!merchantId || !appId || !txnAmt || !referenceId || !token) {
      return NextResponse.json(
        {
          status: "FAILED",
          message: "Missing required fields in request body",
          errorCode: "VALIDATION_ERROR",
          timestamp: new Date().toISOString(),
        },
        { status: 400 },
      )
    }

    // Mock different validation scenarios
    const amount = Number.parseFloat(txnAmt)
    if (amount <= 0) {
      return NextResponse.json(
        {
          status: "FAILED",
          message: "Invalid transaction amount",
          errorCode: "INVALID_AMOUNT",
          timestamp: new Date().toISOString(),
        },
        { status: 400 },
      )
    }

    if (amount > 100000) {
      return NextResponse.json(
        {
          status: "FAILED",
          message: "Transaction amount exceeds limit",
          errorCode: "AMOUNT_LIMIT_EXCEEDED",
          timestamp: new Date().toISOString(),
        },
        { status: 400 },
      )
    }

    // Mock successful validation
    const connectIpsId = `CIP_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

    return NextResponse.json(
      {
        status: "SUCCESS",
        message: "Transaction validated successfully",
        data: {
          merchantId: merchantId,
          appId: appId,
          referenceId: referenceId,
          connectIpsId: connectIpsId,
          txnAmount: txnAmt,
          txnCurrency: "NPR",
          txnStatus: "VALIDATED",
          validationTime: new Date().toISOString(),
          expiryTime: new Date(Date.now() + 10 * 60 * 1000).toISOString(), // 10 minutes
          fees: {
            merchantFee: Math.round(amount * 0.015), // 1.5%
            customerFee: 0,
            totalFee: Math.round(amount * 0.015),
          },
        },
        timestamp: new Date().toISOString(),
      },
      {
        headers: {
          "X-ConnectIPS-RequestID": `req_${Date.now()}`,
          "X-ConnectIPS-Version": "2.1.0",
          "X-Rate-Limit-Remaining": "98",
          "X-Rate-Limit-Reset": new Date(Date.now() + 60000).toISOString(),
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
