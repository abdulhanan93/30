
import { NextResponse } from "next/server"
import { Pool } from "pg"

// Initialize the connection pool only once
const pool = new Pool({
  connectionString: process.env.NEON_DATABASE_URL,
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const registrationNumber = body.registrationNumber

    if (!registrationNumber) {
      return NextResponse.json({ error: "Missing registration number" }, { status: 400 })
    }

    const query = "SELECT name, workshop FROM participants WHERE registration_number = $1"
    const values = [registrationNumber]

    const result = await pool.query(query, values)

    if (result.rows.length > 0) {
      return NextResponse.json(result.rows[0])
    } else {
      return NextResponse.json({ error: "Participant not found" }, { status: 404 })
    }
  } catch (error) {
    console.error("Error processing request:", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
