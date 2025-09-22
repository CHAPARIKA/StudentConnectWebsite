import { NextResponse } from "next/server"
import { getHousingProperties } from "@/lib/database"

export async function GET() {
  try {
    const properties = getHousingProperties()
    return NextResponse.json(properties)
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
