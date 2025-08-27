import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { amount, receiver, remarks } = body

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 200))

    // Mock validation
    if (!amount || !receiver) {
      return NextResponse.json(
        {
          error: "Missing required fields",
          message: "Amount and receiver are required",
          code: "VALIDATION_ERROR",
        },
        { status: 400 },
      )
    }

    if (amount <= 0) {
      return NextResponse.json(
        {
          error: "Invalid amount",
          message: "Amount must be greater than 0",
          code: "INVALID_AMOUNT",
        },
        { status: 400 },
      )
    }

    // Mock successful response
    const transactionId = `TXN_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

    return NextResponse.json(
      {
        success: true,
        transaction_id: transactionId,
        amount: amount,
        receiver: receiver,
        remarks: remarks || "No remarks",
        status: "completed",
        timestamp: new Date().toISOString(),
        fee: Math.round(amount * 0.01), // 1% fee
        balance_after: 50000 - amount, // Mock balance
        message: "Transfer completed successfully",
      },
      {
        headers: {
          "X-Request-ID": `req_${Date.now()}`,
          "X-Rate-Limit-Remaining": "99",
          "X-Rate-Limit-Reset": new Date(Date.now() + 60000).toISOString(),
        },
      },
    )
  } catch (error) {
    return NextResponse.json(
      {
        error: "Internal server error",
        message: "Something went wrong processing your request",
        code: "INTERNAL_ERROR",
      },
      { status: 500 },
    )
  }
}
