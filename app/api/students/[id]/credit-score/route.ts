import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    // Mock credit score history data
    const creditHistory = [
      { date: "2024-01-01", score: 650 },
      { date: "2024-02-01", score: 665 },
      { date: "2024-03-01", score: 680 },
      { date: "2024-04-01", score: 720 },
    ]

    return NextResponse.json(creditHistory)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch credit score history" }, { status: 500 })
  }
}
