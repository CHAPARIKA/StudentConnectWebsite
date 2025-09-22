import { type NextRequest, NextResponse } from "next/server"
import { getStudentTransactions } from "@/lib/database"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const transactions = getStudentTransactions(params.id)
    return NextResponse.json(transactions)
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
