import { NextResponse } from "next/server"
import { getBrands } from "@/lib/database"

export async function GET() {
  try {
    const brands = getBrands()
    return NextResponse.json(brands)
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
