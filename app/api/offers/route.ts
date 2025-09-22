import { NextResponse } from "next/server"
import { getActiveOffers } from "@/lib/database"

export async function GET() {
  try {
    const offers = getActiveOffers()
    return NextResponse.json(offers)
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
