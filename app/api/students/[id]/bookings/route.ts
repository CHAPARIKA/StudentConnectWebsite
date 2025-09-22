import { type NextRequest, NextResponse } from "next/server"
import { getStudentBookings } from "@/lib/database"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const bookings = getStudentBookings(params.id)
    return NextResponse.json(bookings)
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
