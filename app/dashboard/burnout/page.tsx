"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BurnoutAssessmentForm } from "@/components/ui/burnout-assessment-form"
import { BurnoutGauge } from "@/components/ui/burnout-gauge"
import { PersonalBurnoutChart } from "@/components/charts/personal-burnout-chart"
import { 
  AlertTriangle, 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  Calendar,
  Heart,
  Brain,
  Target,
  Workflow,
  Users,
  Moon,
  CheckCircle,
  Clock
} from "lucide-react"
import { toast } from "sonner"

interface BurnoutAssessment {
  id: string
  assessmentDate: string
  emotionalExhaustion: number
  depersonalization: number
  personalAccomplishment: number
  workloadPressure: number
  workLifeBalance: number
  jobSatisfaction: number
  sleepQuality: number
  stressLevel: number
  fatigueLevel: number
  teamSupport: number
  managementSupport: number
  workEnvironment: number
  burnoutScore: number
  riskLevel: "LOW" | "MODERATE" | "HIGH" | "CRITICAL"
  triggers?: string
  copingStrategies?: string
  recommendations?: string
}

interface BurnoutTrends {
  currentAverage: number
  previousAverage: number
  trend: "increasing" | "decreasing" | "stable"
  riskDistribution: {
    LOW: number
    MODERATE: number
    HIGH: number
    CRITICAL: number
  }
}

export default function BurnoutPage() {
  const [assessments, setAssessments] = useState<BurnoutAssessment[]>([])
  const [trends, setTrends] = useState<BurnoutTrends | null>(null)
  const [latestAssessment, setLatestAssessment] = useState<BurnoutAssessment | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [showAssessmentForm, setShowAssessmentForm] = useState(false)

  useEffect(() => {
    fetchBurnoutData()
  }, [])

  const fetchBurnoutData = async () => {
    try {
      const response = await fetch("/api/burnout?period=30&type=DAILY")
      if (response.ok) {
        const data = await response.json()
        setAssessments(data.assessments)
        setTrends(data.trends)
        setLatestAssessment(data.latestAssessment)
      }
    } catch (error) {
      toast.error("Failed to load burnout data")
    } finally {
      setIsLoading(false)
    }
  }

  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case "LOW": return "bg-green-100 text-green-800"
      case "MODERATE": return "bg-yellow-100 text-yellow-800"
      case "HIGH": return "bg-orange-100 text-orange-800"
      case "CRITICAL": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "increasing": return <TrendingUp className="w-4 h-4 text-red-600" />
      case "decreasing": return <TrendingDown className="w-4 h-4 text-green-600" />
      default: return <Activity className="w-4 h-4 text-blue-600" />
    }
  }

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "increasing": return "text-red-600"
      case "decreasing": return "text-green-600"
      default: return "text-blue-600"
    }
  }

  const getCategoryScore = (assessment: BurnoutAssessment, category: string) => {
    switch (category) {
      case "Core Burnout":
        return Math.round((assessment.emotionalExhaustion + assessment.depersonalization + (10 - assessment.personalAccomplishment)) / 3)
      case "Workload":
        return Math.round((assessment.workloadPressure + (10 - assessment.workLifeBalance) + (10 - assessment.jobSatisfaction)) / 3)
      case "Physical":
        return Math.round((assessment.sleepQuality + assessment.stressLevel + assessment.fatigueLevel) / 3)
      case "Environment":
        return Math.round((assessment.teamSupport + assessment.managementSupport + assessment.workEnvironment) / 3)
      default:
        return 0
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gradient">Burnout Monitoring</h1>
          <p className="text-muted-foreground">Track your well-being and prevent burnout</p>
        </div>
        <Button onClick={() => setShowAssessmentForm(!showAssessmentForm)}>
          <AlertTriangle className="w-4 h-4 mr-2" />
          {showAssessmentForm ? "Hide Assessment" : "Take Assessment"}
        </Button>
      </div>

      {showAssessmentForm && (
        <BurnoutAssessmentForm />
      )}

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="glass-card">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center">
                  <AlertTriangle className="w-4 h-4 mr-2 text-orange-600" />
                  Current Score
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">
                  {latestAssessment?.burnoutScore || 0}/100
                </div>
                {latestAssessment && (
                  <Badge className={`mt-2 ${getRiskLevelColor(latestAssessment.riskLevel)}`}>
                    {latestAssessment.riskLevel}
                  </Badge>
                )}
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center">
                  <TrendingUp className="w-4 h-4 mr-2 text-blue-600" />
                  Trend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-2">
                  {trends && getTrendIcon(trends.trend)}
                  <span className={`text-lg font-bold ${getTrendColor(trends?.trend || "stable")}`}>
                    {trends?.trend || "stable"}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {trends?.currentAverage || 0} vs {trends?.previousAverage || 0}
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center">
                  <Calendar className="w-4 h-4 mr-2 text-purple-600" />
                  Assessments
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-600">{assessments.length}</div>
                <p className="text-xs text-muted-foreground">Last 30 days</p>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center">
                  <Activity className="w-4 h-4 mr-2 text-green-600" />
                  Last Assessment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-lg font-bold text-green-600">
                  {latestAssessment ? new Date(latestAssessment.assessmentDate).toLocaleDateString() : "None"}
                </div>
                <p className="text-xs text-muted-foreground">Date</p>
              </CardContent>
            </Card>
          </div>

          {latestAssessment && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Current Burnout Gauge</CardTitle>
                  <CardDescription>Your latest burnout assessment</CardDescription>
                </CardHeader>
                <CardContent className="flex justify-center">
                  <BurnoutGauge value={latestAssessment.burnoutScore} />
                </CardContent>
              </Card>

              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Category Breakdown</CardTitle>
                  <CardDescription>How different areas contribute to your burnout</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {["Core Burnout", "Workload", "Physical", "Environment"].map((category) => {
                    const score = getCategoryScore(latestAssessment, category)
                    const Icon = category === "Core Burnout" ? Heart : 
                                 category === "Workload" ? Workflow :
                                 category === "Physical" ? Moon : Users
                    return (
                      <div key={category} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Icon className="w-4 h-4 text-muted-foreground" />
                            <span className="text-sm font-medium">{category}</span>
                          </div>
                          <span className="text-sm font-bold">{score}/10</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full" 
                            style={{ width: `${(score / 10) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    )
                  })}
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>

        <TabsContent value="trends" className="space-y-4">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Burnout Trend Analysis</CardTitle>
              <CardDescription>Track your burnout levels over time</CardDescription>
            </CardHeader>
            <CardContent>
              <PersonalBurnoutChart />
            </CardContent>
          </Card>

          {trends && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Risk Level Distribution</CardTitle>
                  <CardDescription>Breakdown of your assessment risk levels</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {Object.entries(trends.riskDistribution).map(([level, count]) => (
                      <div key={level} className="flex items-center justify-between">
                        <Badge className={getRiskLevelColor(level)}>
                          {level}
                        </Badge>
                        <span className="text-sm font-medium">{count} assessments</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Trend Summary</CardTitle>
                  <CardDescription>Recent changes in your burnout levels</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Current Average</span>
                      <span className="text-lg font-bold">{trends.currentAverage}/100</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Previous Average</span>
                      <span className="text-lg font-bold">{trends.previousAverage}/100</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Trend</span>
                      <div className="flex items-center space-x-2">
                        {getTrendIcon(trends.trend)}
                        <span className={`font-bold ${getTrendColor(trends.trend)}`}>
                          {trends.trend}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>

        <TabsContent value="details" className="space-y-4">
          {latestAssessment && (
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Latest Assessment Details</CardTitle>
                <CardDescription>Detailed breakdown of your most recent assessment</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Core Burnout Indicators</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm">Emotional Exhaustion</span>
                        <span className="font-medium">{latestAssessment.emotionalExhaustion}/10</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Depersonalization</span>
                        <span className="font-medium">{latestAssessment.depersonalization}/10</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Personal Accomplishment</span>
                        <span className="font-medium">{latestAssessment.personalAccomplishment}/10</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold">Work Environment</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm">Workload Pressure</span>
                        <span className="font-medium">{latestAssessment.workloadPressure}/10</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Work-Life Balance</span>
                        <span className="font-medium">{latestAssessment.workLifeBalance}/10</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Job Satisfaction</span>
                        <span className="font-medium">{latestAssessment.jobSatisfaction}/10</span>
                      </div>
                    </div>
                  </div>
                </div>

                {latestAssessment.recommendations && (
                  <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                    <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">Recommendations</h4>
                    <p className="text-sm text-blue-700 dark:text-blue-300">{latestAssessment.recommendations}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Assessment History</CardTitle>
              <CardDescription>Your recent burnout assessments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {assessments.map((assessment) => (
                  <div key={assessment.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold">{assessment.burnoutScore}</div>
                        <div className="text-xs text-muted-foreground">score</div>
                      </div>
                      <div>
                        <div className="font-medium">
                          {new Date(assessment.assessmentDate).toLocaleDateString()}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {new Date(assessment.assessmentDate).toLocaleTimeString()}
                        </div>
                      </div>
                    </div>
                    <Badge className={getRiskLevelColor(assessment.riskLevel)}>
                      {assessment.riskLevel}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
} 