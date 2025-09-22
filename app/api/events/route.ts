import { NextResponse } from "next/server"
import { getActiveEvents } from "@/lib/database"

export async function GET() {
  try {
    const events = getActiveEvents()
    return NextResponse.json(events)
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
