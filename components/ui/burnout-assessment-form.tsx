"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { 
  AlertTriangle, 
  Heart, 
  Brain, 
  Target, 
  Workflow, 
  Users, 
  Moon, 
  Activity,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  Clock
} from "lucide-react"
import { toast } from "sonner"

interface BurnoutAssessmentData {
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
  triggers?: string
  copingStrategies?: string
}

const defaultAssessment: BurnoutAssessmentData = {
  emotionalExhaustion: 5,
  depersonalization: 5,
  personalAccomplishment: 5,
  workloadPressure: 5,
  workLifeBalance: 5,
  jobSatisfaction: 5,
  sleepQuality: 5,
  stressLevel: 5,
  fatigueLevel: 5,
  teamSupport: 5,
  managementSupport: 5,
  workEnvironment: 5
}

const assessmentQuestions = [
  {
    key: "emotionalExhaustion" as keyof BurnoutAssessmentData,
    label: "Emotional Exhaustion",
    description: "How emotionally drained do you feel from your work?",
    icon: Heart,
    category: "Core Burnout"
  },
  {
    key: "depersonalization" as keyof BurnoutAssessmentData,
    label: "Depersonalization",
    description: "How detached do you feel from your work and colleagues?",
    icon: Brain,
    category: "Core Burnout"
  },
  {
    key: "personalAccomplishment" as keyof BurnoutAssessmentData,
    label: "Personal Accomplishment",
    description: "How effective do you feel in your work?",
    icon: Target,
    category: "Core Burnout"
  },
  {
    key: "workloadPressure" as keyof BurnoutAssessmentData,
    label: "Workload Pressure",
    description: "How overwhelmed do you feel by your workload?",
    icon: Workflow,
    category: "Workload"
  },
  {
    key: "workLifeBalance" as keyof BurnoutAssessmentData,
    label: "Work-Life Balance",
    description: "How well are you balancing work and personal life?",
    icon: Clock,
    category: "Workload"
  },
  {
    key: "jobSatisfaction" as keyof BurnoutAssessmentData,
    label: "Job Satisfaction",
    description: "How satisfied are you with your current role?",
    icon: CheckCircle,
    category: "Workload"
  },
  {
    key: "sleepQuality" as keyof BurnoutAssessmentData,
    label: "Sleep Quality",
    description: "How well are you sleeping?",
    icon: Moon,
    category: "Physical"
  },
  {
    key: "stressLevel" as keyof BurnoutAssessmentData,
    label: "Stress Level",
    description: "How stressed do you feel overall?",
    icon: Activity,
    category: "Physical"
  },
  {
    key: "fatigueLevel" as keyof BurnoutAssessmentData,
    label: "Fatigue Level",
    description: "How tired do you feel during the day?",
    icon: TrendingDown,
    category: "Physical"
  },
  {
    key: "teamSupport" as keyof BurnoutAssessmentData,
    label: "Team Support",
    description: "How supported do you feel by your team?",
    icon: Users,
    category: "Environment"
  },
  {
    key: "managementSupport" as keyof BurnoutAssessmentData,
    label: "Management Support",
    description: "How supported do you feel by management?",
    icon: TrendingUp,
    category: "Environment"
  },
  {
    key: "workEnvironment" as keyof BurnoutAssessmentData,
    label: "Work Environment",
    description: "How positive is your work environment?",
    icon: CheckCircle,
    category: "Environment"
  }
]

const categories = ["Core Burnout", "Workload", "Physical", "Environment"]

export function BurnoutAssessmentForm() {
  const [assessment, setAssessment] = useState<BurnoutAssessmentData>(defaultAssessment)
  const [triggers, setTriggers] = useState("")
  const [copingStrategies, setCopingStrategies] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [results, setResults] = useState<any>(null)

  const handleSliderChange = (key: keyof BurnoutAssessmentData, value: number[]) => {
    setAssessment(prev => ({
      ...prev,
      [key]: value[0]
    }))
  }

  const getScoreColor = (score: number) => {
    if (score <= 3) return "text-green-600"
    if (score <= 6) return "text-yellow-600"
    return "text-red-600"
  }

  const getScoreLabel = (score: number) => {
    if (score <= 3) return "Low"
    if (score <= 6) return "Moderate"
    return "High"
  }

  const calculateBurnoutScore = () => {
    const emotionalExhaustionWeight = 0.4
    const depersonalizationWeight = 0.3
    const personalAccomplishmentWeight = 0.3
    
    const invertedAccomplishment = 10 - assessment.personalAccomplishment
    
    const weightedScore = (
      assessment.emotionalExhaustion * emotionalExhaustionWeight +
      assessment.depersonalization * depersonalizationWeight +
      invertedAccomplishment * personalAccomplishmentWeight
    )
    
    return Math.round(weightedScore * 10)
  }

  const getRiskLevel = (score: number) => {
    if (score < 25) return { level: "LOW", color: "bg-green-100 text-green-800" }
    if (score < 50) return { level: "MODERATE", color: "bg-yellow-100 text-yellow-800" }
    if (score < 75) return { level: "HIGH", color: "bg-orange-100 text-orange-800" }
    return { level: "CRITICAL", color: "bg-red-100 text-red-800" }
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    try {
      const response = await fetch("/api/burnout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...assessment,
          triggers,
          copingStrategies
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setResults(data.assessment)
        setShowResults(true)
        toast.success("Burnout assessment saved successfully!")
      } else {
        toast.error("Failed to save assessment")
      }
    } catch (error) {
      toast.error("An error occurred while saving the assessment")
    } finally {
      setIsSubmitting(false)
    }
  }

  const burnoutScore = calculateBurnoutScore()
  const riskLevel = getRiskLevel(burnoutScore)

  return (
    <div className="space-y-6">
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center">
            <AlertTriangle className="w-5 h-5 mr-2 text-orange-600" />
            Daily Burnout Assessment
          </CardTitle>
          <CardDescription>
            Take a moment to assess your current burnout levels. This helps track your well-being over time.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {categories.map((category) => (
            <div key={category} className="space-y-4">
              <h3 className="text-lg font-semibold text-gradient">{category}</h3>
              <div className="grid gap-4">
                {assessmentQuestions
                  .filter(q => q.category === category)
                  .map((question) => {
                    const Icon = question.icon
                    return (
                      <div key={question.key} className="space-y-3">
                        <div className="flex items-center space-x-2">
                          <Icon className="w-4 h-4 text-muted-foreground" />
                          <Label className="text-sm font-medium">
                            {question.label}
                          </Label>
                          <Badge variant="outline" className={getScoreColor(assessment[question.key])}>
                            {getScoreLabel(assessment[question.key])}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {question.description}
                        </p>
                        <div className="space-y-2">
                          <Slider
                            value={[assessment[question.key]]}
                            onValueChange={(value) => handleSliderChange(question.key, value)}
                            max={10}
                            min={1}
                            step={1}
                            className="w-full"
                          />
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>1 - Very Low</span>
                            <span>10 - Very High</span>
                          </div>
                        </div>
                      </div>
                    )
                  })}
              </div>
            </div>
          ))}

          <div className="space-y-4">
            <div>
              <Label htmlFor="triggers">What triggered these feelings today?</Label>
              <Textarea
                id="triggers"
                placeholder="Describe any specific events or situations that contributed to your current state..."
                value={triggers}
                onChange={(e) => setTriggers(e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="coping">What coping strategies are you using?</Label>
              <Textarea
                id="coping"
                placeholder="Describe any strategies you're using to manage stress and maintain well-being..."
                value={copingStrategies}
                onChange={(e) => setCopingStrategies(e.target.value)}
                className="mt-2"
              />
            </div>
          </div>

          {/* Current Score Preview */}
          <Card className="border-blue-200 bg-blue-50 dark:bg-blue-950/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Current Burnout Score</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-2xl font-bold text-blue-600">{burnoutScore}/100</div>
                <Badge className={riskLevel.color}>
                  {riskLevel.level} RISK
                </Badge>
              </div>
              <Progress value={burnoutScore} className="mt-2" />
            </CardContent>
          </Card>

          <Button 
            onClick={handleSubmit} 
            disabled={isSubmitting}
            className="w-full"
          >
            {isSubmitting ? "Saving..." : "Submit Assessment"}
          </Button>
        </CardContent>
      </Card>

      {showResults && results && (
        <Card className="glass-card border-green-200">
          <CardHeader>
            <CardTitle className="flex items-center text-green-600">
              <CheckCircle className="w-5 h-5 mr-2" />
              Assessment Results
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-sm text-muted-foreground">Burnout Score</span>
                <p className="text-2xl font-bold text-green-600">{results.burnoutScore}/100</p>
              </div>
              <div>
                <span className="text-sm text-muted-foreground">Risk Level</span>
                <Badge className={riskLevel.color}>
                  {results.riskLevel}
                </Badge>
              </div>
            </div>
            
            {results.recommendations && (
              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  <strong>Recommendations:</strong> {results.recommendations}
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
} 