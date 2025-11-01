import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { prisma } from "@/lib/prisma"
import { z } from "zod"

const createTeamSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
})

export async function GET(request: NextRequest) {
  try {
    // Check if we're in build time
    if (process.env.NODE_ENV === 'production' && !process.env.DATABASE_URL) {
      return NextResponse.json(
        { managedTeams: [], memberTeams: [] },
        { status: 200 }
      )
    }

    const session = await getServerSession()
    
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      include: {
        managedTeams: true,
        teamMemberships: {
          include: {
            team: true,
          },
        },
      },
    })

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    // Get teams where user is manager
    const managedTeams = user.managedTeams
    // Get teams where user is a member
    const memberTeams = user.teamMemberships.map(tm => tm.team)

    return NextResponse.json({
      managedTeams,
      memberTeams,
    })
  } catch (error) {
    console.error("Error fetching teams:", error)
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
    const { name, description } = createTeamSchema.parse(body)

    // Check if user is an Agile Master
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    })

    if (!user || user.role !== "AGILE_MASTER") {
      return NextResponse.json(
        { error: "Only Agile Masters can create teams" },
        { status: 403 }
      )
    }

    const team = await prisma.team.create({
      data: {
        name,
        description,
        managerId: user.id,
      },
      include: {
        manager: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    })

    return NextResponse.json(team, { status: 201 })
  } catch (error) {
    console.error("Error creating team:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
} 