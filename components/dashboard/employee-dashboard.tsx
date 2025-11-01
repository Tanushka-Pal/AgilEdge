"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { MetricCard } from "@/components/ui/metric-card"
import { TaskCard } from "@/components/ui/task-card"
import { MoodSelector } from "@/components/ui/mood-selector"
import { PersonalVelocityChart } from "@/components/charts/personal-velocity-chart"
import { PersonalBurnoutChart } from "@/components/charts/personal-burnout-chart"
import { CheckSquare, Target, TrendingUp, Clock, User, Zap, Plus, Calendar, Star } from "lucide-react"

export function EmployeeDashboard() {
  return (
    <div className="min-h-screen p-6 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-60 h-60 bg-red-500/10 rounded-full blur-3xl animate-float"></div>
        <div
          className="absolute bottom-20 left-20 w-80 h-80 bg-yellow-500/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "3s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "6s" }}
        ></div>
      </div>

      <div className="relative z-10 space-y-8">
        {/* Welcome Header */}
        <div className="glass-card p-8 animate-float">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-yellow-600 rounded-lg flex items-center justify-center animate-glow">
                  <User className="w-6 h-6 text-white" />
                </div>
                <Badge className="status-info px-4 py-2">👋 Personal Dashboard</Badge>
              </div>
              <h1 className="text-4xl font-bold text-gradient mb-2">Good morning, John!</h1>
              <p className="text-xl text-black dark:text-white opacity-80">
                You're crushing it this sprint! 8 tasks completed with excellent velocity.
              </p>
            </div>
            <div className="flex space-x-3">
              <Button className="btn-primary">
                <Plus className="w-4 h-4 mr-2" />
                New Task
              </Button>
              <Button variant="outline" className="glass border-gradient bg-transparent">
                <Calendar className="w-4 h-4 mr-2" />
                My Calendar
              </Button>
            </div>
          </div>
        </div>

        {/* Personal Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Tasks Completed"
            value="8"
            change="+3 this week"
            trend="up"
            icon={CheckSquare}
            className="glass-card animate-float"
            style={{ animationDelay: "0.1s" }}
          />
          <MetricCard
            title="Story Points"
            value="34"
            change="+12 vs last sprint"
            trend="up"
            icon={Target}
            className="glass-card animate-float"
            style={{ animationDelay: "0.2s" }}
          />
          <MetricCard
            title="Velocity Score"
            value="92"
            change="+8% improvement"
            trend="up"
            icon={TrendingUp}
            className="glass-card animate-float"
            style={{ animationDelay: "0.3s" }}
          />
          <MetricCard
            title="Focus Time"
            value="6.2h"
            change="Daily average"
            trend="neutral"
            icon={Clock}
            className="glass-card animate-float"
            style={{ animationDelay: "0.4s" }}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Tasks Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Current Sprint Tasks */}
            <Card className="glass-card animate-float" style={{ animationDelay: "0.5s" }}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-gradient flex items-center">
                      <CheckSquare className="w-5 h-5 mr-2" />
                      My Sprint Tasks
                    </CardTitle>
                    <CardDescription className="text-black dark:text-white opacity-80">
                      Current sprint progress and active tasks
                    </CardDescription>
                  </div>
                  <Badge className="status-success">Sprint 24</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-black dark:text-white">Sprint Progress</span>
                    <span className="text-sm text-black dark:text-white opacity-80">8/12 tasks</span>
                  </div>
                  <Progress value={67} className="h-3" />
                </div>

                <div className="space-y-4">
                  {[
                    {
                      id: "1",
                      title: "Implement user authentication",
                      description: "Add login and registration functionality",
                      status: "in-progress" as const,
                      priority: "high" as const,
                      storyPoints: 8,
                      timeSpent: 240,
                      estimatedTime: 480,
                    },
                    {
                      id: "2",
                      title: "Design dashboard layout",
                      description: "Create responsive dashboard components",
                      status: "todo" as const,
                      priority: "medium" as const,
                      storyPoints: 5,
                      timeSpent: 0,
                      estimatedTime: 360,
                    },
                    {
                      id: "3",
                      title: "API integration",
                      description: "Connect frontend with backend APIs",
                      status: "review" as const,
                      priority: "high" as const,
                      storyPoints: 6,
                      timeSpent: 180,
                      estimatedTime: 300,
                    },
                  ].map((task, index) => (
                    <TaskCard key={index} task={task} className="glass hover:bg-white/20" />
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Performance Charts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="glass-card animate-float" style={{ animationDelay: "0.6s" }}>
                <CardHeader>
                  <CardTitle className="text-gradient flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2" />
                    My Velocity
                  </CardTitle>
                  <CardDescription className="text-black dark:text-white opacity-80">
                    Personal story points over time
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <PersonalVelocityChart />
                </CardContent>
              </Card>

              <Card className="glass-card animate-float" style={{ animationDelay: "0.7s" }}>
                <CardHeader>
                  <CardTitle className="text-gradient flex items-center">
                    <Star className="w-5 h-5 mr-2" />
                    Wellbeing Score
                  </CardTitle>
                  <CardDescription className="text-black dark:text-white opacity-80">
                    Your health and productivity trends
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <PersonalBurnoutChart />
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Mood Tracker */}
            <Card className="glass-card animate-float" style={{ animationDelay: "0.8s" }}>
              <CardHeader>
                <CardTitle className="text-gradient flex items-center">
                  <Star className="w-5 h-5 mr-2" />
                  Daily Check-in
                </CardTitle>
                <CardDescription className="text-black dark:text-white opacity-80">
                  How are you feeling today?
                </CardDescription>
              </CardHeader>
              <CardContent>
                <MoodSelector 
                  selected="happy" 
                  onSelect={(mood) => console.log('Selected mood:', mood)} 
                />
                <div className="mt-4 p-3 glass rounded-lg">
                  <p className="text-sm text-black dark:text-white opacity-80">
                    💡 <strong>AI Insight:</strong> Your productivity peaks between 9-11 AM. Consider scheduling complex
                    tasks during this time.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Team Updates */}
            <Card className="glass-card animate-float" style={{ animationDelay: "0.9s" }}>
              <CardHeader>
                <CardTitle className="text-gradient flex items-center">
                  <User className="w-5 h-5 mr-2" />
                  Team Updates
                </CardTitle>
                <CardDescription className="text-black dark:text-white opacity-80">
                  Latest from your team
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      author: "Sarah (Scrum Master)",
                      message: "Great work on the authentication feature! 🎉",
                      time: "2h ago",
                      type: "praise",
                    },
                    {
                      author: "Mike (Developer)",
                      message: "Code review completed for PR #234",
                      time: "4h ago",
                      type: "update",
                    },
                    {
                      author: "Lisa (Designer)",
                      message: "New design mockups ready for review",
                      time: "1d ago",
                      type: "info",
                    },
                  ].map((update, index) => (
                    <div key={index} className="glass p-3 rounded-lg">
                      <div className="flex items-start space-x-2">
                        <div
                          className={`w-2 h-2 rounded-full mt-2 ${
                            update.type === "praise"
                              ? "bg-green-500"
                              : update.type === "update"
                                ? "bg-blue-500"
                                : "bg-yellow-500"
                          }`}
                        ></div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-black dark:text-white">{update.author}</p>
                          <p className="text-sm text-black dark:text-white opacity-80">{update.message}</p>
                          <p className="text-xs text-black dark:text-white opacity-60 mt-1">{update.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="glass-card animate-float" style={{ animationDelay: "1s" }}>
              <CardHeader>
                <CardTitle className="text-gradient flex items-center">
                  <Zap className="w-5 h-5 mr-2" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button className="w-full btn-primary justify-start">
                    <Plus className="w-4 h-4 mr-2" />
                    Create New Task
                  </Button>
                  <Button variant="outline" className="w-full glass border-gradient justify-start bg-transparent">
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule Focus Time
                  </Button>
                  <Button variant="outline" className="w-full glass border-gradient justify-start bg-transparent">
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Update Task Status
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
