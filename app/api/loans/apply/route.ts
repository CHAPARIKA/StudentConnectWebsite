import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const applicationData = await request.json()

    // In a real app, this would save to database and trigger approval workflow
    const newApplication = {
      id: Math.random().toString(36).substr(2, 9),
      ...applicationData,
      status: "pending",
      appliedAt: new Date().toISOString(),
    }

    return NextResponse.json(newApplication, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to submit loan application" }, { status: 500 })
  }
}
