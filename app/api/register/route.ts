import { NextRequest, NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import { z } from "zod"

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(["AGILE_MASTER", "EMPLOYEE"]),
  companyName: z.string().optional()
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, password, role, companyName } = registerSchema.parse(body)

    // For development, simulate successful registration without database
    // In production, this would check for existing users and create new ones
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12)

    // Simulate successful user creation
    const user = {
      id: "dev-user-" + Date.now(),
      name,
      email,
      password: hashedPassword,
      role,
      companyName,
      createdAt: new Date(),
      updatedAt: new Date()
    }

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user

    return NextResponse.json(
      { message: "User created successfully", user: userWithoutPassword },
      { status: 201 }
    )
  } catch (error) {
    console.error("Registration error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
} 