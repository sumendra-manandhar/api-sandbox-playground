import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = Number.parseInt(searchParams.get("limit") || "10")
    const offset = Number.parseInt(searchParams.get("offset") || "0")

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 150))

    // Mock transaction data
    const mockTransactions = Array.from({ length: 50 }, (_, i) => ({
      transaction_id: `TXN_${Date.now() - i * 86400000}_${Math.random().toString(36).substr(2, 9)}`,
      type: Math.random() > 0.5 ? "credit" : "debit",
      amount: Math.floor(Math.random() * 10000) + 100,
      description: ["Transfer to USER123", "Payment received", "ATM withdrawal", "Online purchase", "Salary credit"][
        Math.floor(Math.random() * 5)
      ],
      timestamp: new Date(Date.now() - i * 86400000).toISOString(),
      status: "completed",
      balance_after: 50000 - i * 1000,
    }))

    const paginatedTransactions = mockTransactions.slice(offset, offset + limit)

    return NextResponse.json(
      {
        success: true,
        transactions: paginatedTransactions,
        pagination: {
          limit,
          offset,
          total: mockTransactions.length,
          has_more: offset + limit < mockTransactions.length,
        },
        message: "Transactions retrieved successfully",
      },
      {
        headers: {
          "X-Request-ID": `req_${Date.now()}`,
          "X-Rate-Limit-Remaining": "199",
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
