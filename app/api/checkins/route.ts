import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { prisma } from "@/lib/prisma"
import { z } from "zod"

const createCheckinSchema = z.object({
  mood: z.enum(["HAPPY", "NEUTRAL", "STRESSED", "OVERWHELMED"]),
  energyLevel: z.number().min(1).max(10),
  blockers: z.string().optional(),
  comments: z.string().optional(),
})

export async function GET(request: NextRequest) {
  try {
    // Check if we're in build time
    if (process.env.NODE_ENV === 'production' && !process.env.DATABASE_URL) {
      return NextResponse.json([], { status: 200 })
    }

    const session = await getServerSession()
    
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId") || session.user.id
    const date = searchParams.get("date")

    const where: any = { userId }
    
    if (date) {
      const startOfDay = new Date(date)
      startOfDay.setHours(0, 0, 0, 0)
      const endOfDay = new Date(date)
      endOfDay.setHours(23, 59, 59, 999)
      
      where.date = {
        gte: startOfDay,
        lte: endOfDay,
      }
    }

    const checkins = await prisma.dailyCheckin.findMany({
      where,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        date: "desc",
      },
    })

    return NextResponse.json(checkins)
  } catch (error) {
    console.error("Error fetching check-ins:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    // Check if we're in build time
    if (process.env.NODE_ENV === 'production' && !process.env.DATABASE_URL) {
      return NextResponse.json(
        { error: "Database not configured for production" },
        { status: 503 }
      )
    }

    const session = await getServerSession()
    
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { mood, energyLevel, blockers, comments } = createCheckinSchema.parse(body)

    // Check if user already has a check-in for today
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    const existingCheckin = await prisma.dailyCheckin.findFirst({
      where: {
        userId: session.user.id,
        date: {
          gte: today,
          lt: tomorrow,
        },
      },
    })

    if (existingCheckin) {
      return NextResponse.json(
        { error: "Daily check-in already submitted for today" },
        { status: 400 }
      )
    }

    const checkin = await prisma.dailyCheckin.create({
      data: {
        userId: session.user.id,
        date: new Date(),
        mood,
        energyLevel,
        blockers,
        comments,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    })

    return NextResponse.json(checkin, { status: 201 })
  } catch (error) {
    console.error("Error creating check-in:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
} 