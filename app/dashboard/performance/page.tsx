"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { BurnoutGauge } from "@/components/ui/burnout-gauge"
import { PersonalVelocityChart } from "@/components/charts/personal-velocity-chart"
import { PersonalBurnoutChart } from "@/components/charts/personal-burnout-chart"
import { TrendingUp, TrendingDown, Target, Clock, Award, AlertTriangle, Calendar, Zap } from "lucide-react"

export default function PerformancePage() {
  const performanceData = {
    velocity: 85,
    burnoutScore: 65,
    tasksCompleted: 24,
    tasksInProgress: 3,
    averageTaskTime: 4.2,
    sprintCompletion: 92,
    codeQuality: 88,
    teamCollaboration: 95,
    onTimeDelivery: 87,
    weeklyHours: 42,
    overtimeHours: 3,
    meetingsAttended: 8,
    codeReviews: 12,
    pullRequests: 15,
    bugsFixed: 8,
    featuresDelivered: 6
  }

  const recentAchievements = [
    {
      id: 1,
      title: "Completed Sprint Ahead of Schedule",
      description: "Finished all assigned tasks 2 days early",
      date: "2024-01-10",
      type: "achievement"
    },
    {
      id: 2,
      title: "High Code Quality Score",
      description: "Achieved 95% code quality rating",
      date: "2024-01-08",
      type: "achievement"
    },
    {
      id: 3,
      title: "Team Collaboration Award",
      description: "Recognized for excellent team support",
      date: "2024-01-05",
      type: "recognition"
    }
  ]

  const improvementAreas = [
    {
      area: "Time Management",
      current: 75,
      target: 90,
      description: "Focus on better task prioritization"
    },
    {
      area: "Documentation",
      current: 60,
      target: 85,
      description: "Improve code documentation practices"
    },
    {
      area: "Testing Coverage",
      current: 70,
      target: 90,
      description: "Increase unit test coverage"
    }
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gradient">Performance Dashboard</h1>
          <p className="text-muted-foreground">Track your productivity and growth metrics</p>
        </div>
        <Button className="glass border-gradient">
          <Calendar className="w-4 h-4 mr-2" />
          Generate Report
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="glass-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <Target className="w-4 h-4 mr-2 text-blue-600" />
              Velocity Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{performanceData.velocity}</div>
            <p className="text-xs text-muted-foreground">Points per sprint</p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <Zap className="w-4 h-4 mr-2 text-green-600" />
              Tasks Completed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{performanceData.tasksCompleted}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <Clock className="w-4 h-4 mr-2 text-orange-600" />
              Avg Task Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{performanceData.averageTaskTime}h</div>
            <p className="text-xs text-muted-foreground">Per task</p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <Award className="w-4 h-4 mr-2 text-purple-600" />
              Sprint Completion
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{performanceData.sprintCompletion}%</div>
            <p className="text-xs text-muted-foreground">Last sprint</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Velocity Trend</CardTitle>
            <CardDescription>Your productivity over the last 6 sprints</CardDescription>
          </CardHeader>
          <CardContent>
            <PersonalVelocityChart />
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Burnout Monitoring</CardTitle>
            <CardDescription>Track your stress levels and work-life balance</CardDescription>
          </CardHeader>
          <CardContent>
            <PersonalBurnoutChart />
          </CardContent>
        </Card>
      </div>

      {/* Burnout Gauge and Quality Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Burnout Risk</CardTitle>
            <CardDescription>Current stress level assessment</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <BurnoutGauge value={performanceData.burnoutScore} />
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Quality Metrics</CardTitle>
            <CardDescription>Code quality and collaboration scores</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Code Quality</span>
                <span>{performanceData.codeQuality}%</span>
              </div>
              <Progress value={performanceData.codeQuality} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Team Collaboration</span>
                <span>{performanceData.teamCollaboration}%</span>
              </div>
              <Progress value={performanceData.teamCollaboration} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>On-time Delivery</span>
                <span>{performanceData.onTimeDelivery}%</span>
              </div>
              <Progress value={performanceData.onTimeDelivery} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Activity Summary</CardTitle>
            <CardDescription>This week's activity breakdown</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm">Hours Worked</span>
              <span className="text-sm font-medium">{performanceData.weeklyHours}h</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm">Overtime</span>
              <span className="text-sm font-medium text-orange-600">{performanceData.overtimeHours}h</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm">Meetings</span>
              <span className="text-sm font-medium">{performanceData.meetingsAttended}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm">Code Reviews</span>
              <span className="text-sm font-medium">{performanceData.codeReviews}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm">Pull Requests</span>
              <span className="text-sm font-medium">{performanceData.pullRequests}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Improvement Areas */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center">
            <AlertTriangle className="w-5 h-5 mr-2 text-yellow-600" />
            Areas for Improvement
          </CardTitle>
          <CardDescription>Focus areas to enhance your performance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {improvementAreas.map((area, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium">{area.area}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground">{area.current}%</span>
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-medium">{area.target}%</span>
                  </div>
                </div>
                <Progress value={area.current} className="h-2" />
                <p className="text-sm text-muted-foreground">{area.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Achievements */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Award className="w-5 h-5 mr-2 text-yellow-600" />
            Recent Achievements
          </CardTitle>
          <CardDescription>Your latest accomplishments and recognitions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentAchievements.map((achievement) => (
              <div key={achievement.id} className="flex items-start space-x-3 p-3 rounded-lg bg-white/50 dark:bg-gray-800/50">
                <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
                  <Award className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium">{achievement.title}</h4>
                  <p className="text-sm text-muted-foreground">{achievement.description}</p>
                  <p className="text-xs text-muted-foreground mt-1">{achievement.date}</p>
                </div>
                <Badge variant="outline" className="text-xs">
                  {achievement.type}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
} 