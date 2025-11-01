import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { prisma } from "@/lib/prisma"
import { z } from "zod"

const burnoutAssessmentSchema = z.object({
  emotionalExhaustion: z.number().min(1).max(10),
  depersonalization: z.number().min(1).max(10),
  personalAccomplishment: z.number().min(1).max(10),
  workloadPressure: z.number().min(1).max(10),
  workLifeBalance: z.number().min(1).max(10),
  jobSatisfaction: z.number().min(1).max(10),
  sleepQuality: z.number().min(1).max(10),
  stressLevel: z.number().min(1).max(10),
  fatigueLevel: z.number().min(1).max(10),
  teamSupport: z.number().min(1).max(10),
  managementSupport: z.number().min(1).max(10),
  workEnvironment: z.number().min(1).max(10),
  triggers: z.string().optional(),
  copingStrategies: z.string().optional(),
  assessmentType: z.enum(["DAILY", "WEEKLY", "MONTHLY"]).default("DAILY")
})

// Calculate burnout score based on assessment data
function calculateBurnoutScore(data: z.infer<typeof burnoutAssessmentSchema>): { score: number; riskLevel: "LOW" | "MODERATE" | "HIGH" | "CRITICAL" } {
  // Weighted calculation based on research-backed burnout indicators
  const emotionalExhaustionWeight = 0.4
  const depersonalizationWeight = 0.3
  const personalAccomplishmentWeight = 0.3
  
  // Invert personal accomplishment (higher is better, so we subtract from 10)
  const invertedAccomplishment = 10 - data.personalAccomplishment
  
  // Calculate weighted score
  const weightedScore = (
    data.emotionalExhaustion * emotionalExhaustionWeight +
    data.depersonalization * depersonalizationWeight +
    invertedAccomplishment * personalAccomplishmentWeight
  )
  
  // Convert to 0-100 scale
  const score = Math.round(weightedScore * 10)
  
  // Determine risk level
  let riskLevel: "LOW" | "MODERATE" | "HIGH" | "CRITICAL"
  if (score < 25) {
    riskLevel = "LOW"
  } else if (score < 50) {
    riskLevel = "MODERATE"
  } else if (score < 75) {
    riskLevel = "HIGH"
  } else {
    riskLevel = "CRITICAL"
  }
  
  return { score, riskLevel }
}

// Generate AI recommendations based on burnout data
function generateRecommendations(data: z.infer<typeof burnoutAssessmentSchema>, riskLevel: string): string {
  const recommendations = []
  
  if (data.emotionalExhaustion > 7) {
    recommendations.push("Consider taking short breaks throughout the day and practicing mindfulness techniques.")
  }
  
  if (data.workloadPressure > 7) {
    recommendations.push("Discuss workload with your manager and prioritize tasks effectively.")
  }
  
  if (data.sleepQuality < 5) {
    recommendations.push("Improve sleep hygiene: establish a regular sleep schedule and avoid screens before bed.")
  }
  
  if (data.workLifeBalance < 5) {
    recommendations.push("Set clear boundaries between work and personal time. Consider flexible work arrangements.")
  }
  
  if (data.stressLevel > 7) {
    recommendations.push("Practice stress management techniques like deep breathing, exercise, or meditation.")
  }
  
  if (riskLevel === "HIGH" || riskLevel === "CRITICAL") {
    recommendations.push("Consider speaking with HR or a mental health professional about your workload and stress levels.")
  }
  
  return recommendations.join(" ")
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
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const validatedData = burnoutAssessmentSchema.parse(body)
    
    // Calculate burnout score and risk level
    const { score, riskLevel } = calculateBurnoutScore(validatedData)
    
    // Generate recommendations
    const recommendations = generateRecommendations(validatedData, riskLevel)
    
    // Create burnout assessment
    const assessment = await prisma.burnoutAssessment.create({
      data: {
        userId: session.user.id,
        assessmentDate: new Date(),
        emotionalExhaustion: validatedData.emotionalExhaustion,
        depersonalization: validatedData.depersonalization,
        personalAccomplishment: validatedData.personalAccomplishment,
        workloadPressure: validatedData.workloadPressure,
        workLifeBalance: validatedData.workLifeBalance,
        jobSatisfaction: validatedData.jobSatisfaction,
        sleepQuality: validatedData.sleepQuality,
        stressLevel: validatedData.stressLevel,
        fatigueLevel: validatedData.fatigueLevel,
        teamSupport: validatedData.teamSupport,
        managementSupport: validatedData.managementSupport,
        workEnvironment: validatedData.workEnvironment,
        burnoutScore: score,
        riskLevel,
        triggers: validatedData.triggers,
        copingStrategies: validatedData.copingStrategies,
        recommendations,
        assessmentType: validatedData.assessmentType
      }
    })

    return NextResponse.json({
      message: "Burnout assessment saved successfully",
      assessment: {
        ...assessment,
        recommendations
      }
    }, { status: 201 })
  } catch (error) {
    console.error("Burnout assessment error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    // Check if we're in build time
    if (process.env.NODE_ENV === 'production' && !process.env.DATABASE_URL) {
      return NextResponse.json(
        { 
          assessments: [],
          trends: {
            currentAverage: 0,
            previousAverage: 0,
            trend: "stable",
            riskDistribution: { LOW: 0, MODERATE: 0, HIGH: 0, CRITICAL: 0 }
          },
          latestAssessment: null
        },
        { status: 200 }
      )
    }

    const session = await getServerSession()
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const period = searchParams.get("period") || "30" // days
    const type = searchParams.get("type") || "DAILY"

    const startDate = new Date()
    startDate.setDate(startDate.getDate() - parseInt(period))

    // Get burnout assessments for the specified period
    const assessments = await prisma.burnoutAssessment.findMany({
      where: {
        userId: session.user.id,
        assessmentDate: {
          gte: startDate
        },
        assessmentType: type as "DAILY" | "WEEKLY" | "MONTHLY"
      },
      orderBy: {
        assessmentDate: "desc"
      }
    })

    // Calculate trends
    const recentAssessments = assessments.slice(0, 7) // Last 7 assessments
    const olderAssessments = assessments.slice(7, 14) // Previous 7 assessments

    const recentAvg = recentAssessments.length > 0 
      ? recentAssessments.reduce((sum, a) => sum + a.burnoutScore, 0) / recentAssessments.length 
      : 0

    const olderAvg = olderAssessments.length > 0 
      ? olderAssessments.reduce((sum, a) => sum + a.burnoutScore, 0) / olderAssessments.length 
      : 0

    const trend = recentAvg > olderAvg ? "increasing" : recentAvg < olderAvg ? "decreasing" : "stable"

    // Get risk level distribution
    const riskDistribution = {
      LOW: assessments.filter(a => a.riskLevel === "LOW").length,
      MODERATE: assessments.filter(a => a.riskLevel === "MODERATE").length,
      HIGH: assessments.filter(a => a.riskLevel === "HIGH").length,
      CRITICAL: assessments.filter(a => a.riskLevel === "CRITICAL").length
    }

    // Get latest assessment
    const latestAssessment = assessments[0] || null

    return NextResponse.json({
      assessments,
      trends: {
        currentAverage: Math.round(recentAvg),
        previousAverage: Math.round(olderAvg),
        trend,
        riskDistribution
      },
      latestAssessment
    })
  } catch (error) {
    console.error("Get burnout assessments error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
} 