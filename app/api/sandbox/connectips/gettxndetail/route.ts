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
    const { merchantId, appId, referenceId, txnAmt, token } = body

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 200))

    // Mock validation
    if (!merchantId || !appId || !referenceId || !token) {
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

    // Mock different transaction statuses based on reference ID
    const mockStatuses = ["SUCCESS", "PENDING", "FAILED", "CANCELLED"]
    const statusIndex = referenceId.length % mockStatuses.length
    const txnStatus = mockStatuses[statusIndex]

    const connectIpsId = `CIP_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    const bankTxnId = `BNK_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`

    // Mock transaction detail response
    const baseResponse = {
      merchantId: merchantId,
      appId: appId,
      referenceId: referenceId,
      connectIpsId: connectIpsId,
      txnAmount: txnAmt,
      txnCurrency: "NPR",
      txnStatus: txnStatus,
      txnDate: new Date().toISOString(),
    }

    if (txnStatus === "SUCCESS") {
      return NextResponse.json(
        {
          status: "SUCCESS",
          message: "Transaction completed successfully",
          data: {
            ...baseResponse,
            bankTxnId: bankTxnId,
            bankName: "Nepal Investment Bank Ltd",
            bankCode: "NIBL",
            customerName: "John Doe",
            customerAccount: "****1234",
            completedTime: new Date().toISOString(),
            fees: {
              merchantFee: Math.round(Number.parseFloat(txnAmt) * 0.015),
              customerFee: 0,
              totalFee: Math.round(Number.parseFloat(txnAmt) * 0.015),
            },
            settlement: {
              settlementDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
              settlementAmount: Number.parseFloat(txnAmt) - Math.round(Number.parseFloat(txnAmt) * 0.015),
              settlementStatus: "PENDING",
            },
          },
          timestamp: new Date().toISOString(),
        },
        {
          headers: {
            "X-ConnectIPS-RequestID": `req_${Date.now()}`,
            "X-ConnectIPS-Version": "2.1.0",
          },
        },
      )
    } else if (txnStatus === "PENDING") {
      return NextResponse.json({
        status: "PENDING",
        message: "Transaction is being processed",
        data: {
          ...baseResponse,
          processingTime: new Date().toISOString(),
          estimatedCompletion: new Date(Date.now() + 5 * 60 * 1000).toISOString(),
        },
        timestamp: new Date().toISOString(),
      })
    } else if (txnStatus === "FAILED") {
      return NextResponse.json({
        status: "FAILED",
        message: "Transaction failed",
        data: {
          ...baseResponse,
          failureReason: "Insufficient funds in customer account",
          failureCode: "INSUFFICIENT_FUNDS",
          failedTime: new Date().toISOString(),
        },
        timestamp: new Date().toISOString(),
      })
    } else {
      return NextResponse.json({
        status: "CANCELLED",
        message: "Transaction was cancelled by user",
        data: {
          ...baseResponse,
          cancelledTime: new Date().toISOString(),
          cancelledBy: "CUSTOMER",
        },
        timestamp: new Date().toISOString(),
      })
    }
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
