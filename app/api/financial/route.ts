import { NextResponse } from "next/server"
import { getFinancialInstitutions } from "@/lib/database"

export async function GET() {
  try {
    const institutions = getFinancialInstitutions()
    return NextResponse.json(institutions)
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
