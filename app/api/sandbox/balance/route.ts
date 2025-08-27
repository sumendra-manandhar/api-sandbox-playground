import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const accountId = searchParams.get("account_id")

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 100))

    if (!accountId) {
      return NextResponse.json(
        {
          error: "Missing account_id",
          message: "Account ID is required",
          code: "VALIDATION_ERROR",
        },
        { status: 400 },
      )
    }

    // Mock account data
    const mockAccounts: Record<string, any> = {
      USER123: {
        account_id: "USER123",
        balance: 5000,
        currency: "NPR",
        account_type: "savings",
        status: "active",
      },
      USER456: {
        account_id: "USER456",
        balance: 25000,
        currency: "NPR",
        account_type: "current",
        status: "active",
      },
    }

    const account = mockAccounts[accountId] || {
      account_id: accountId,
      balance: Math.floor(Math.random() * 100000),
      currency: "NPR",
      account_type: "savings",
      status: "active",
    }

    return NextResponse.json(
      {
        success: true,
        ...account,
        last_updated: new Date().toISOString(),
        available_balance: account.balance - 1000, // Mock reserved amount
        message: "Balance retrieved successfully",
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
