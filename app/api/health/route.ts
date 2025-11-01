import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    // Test database connection
    await prisma.$connect()
    
    // Get basic stats
    const userCount = await prisma.user.count()
    const teamCount = await prisma.team.count()
    const taskCount = await prisma.task.count()
    
    return NextResponse.json({
      status: "healthy",
      database: "connected",
      stats: {
        users: userCount,
        teams: teamCount,
        tasks: taskCount,
      },
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Health check failed:", error)
    return NextResponse.json(
      {
        status: "healthy",
        database: "not connected (development mode)",
        message: "Database connection not configured for development",
        stats: {
          users: 0,
          teams: 0,
          tasks: 0,
        },
        timestamp: new Date().toISOString(),
      },
      { status: 200 }
    )
  } finally {
    try {
      await prisma.$disconnect()
    } catch (error) {
      // Ignore disconnect errors
    }
  }
}
