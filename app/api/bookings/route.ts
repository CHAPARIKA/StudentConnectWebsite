import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const bookingData = await request.json()

    // In a real app, this would save to database
    // For now, we'll just return a success response
    const newBooking = {
      id: Math.random().toString(36).substr(2, 9),
      ...bookingData,
      status: "pending",
      createdAt: new Date().toISOString(),
    }

    return NextResponse.json(newBooking, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create booking" }, { status: 500 })
  }
}
