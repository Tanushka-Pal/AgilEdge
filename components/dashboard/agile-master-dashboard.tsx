"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { MetricCard } from "@/components/ui/metric-card"
import { SprintProgressChart } from "@/components/charts/sprint-progress-chart"
import { VelocityChart } from "@/components/charts/velocity-chart"
import { BurnoutTrendChart } from "@/components/charts/burnout-trend-chart"
import { Users, Target, TrendingUp, AlertTriangle, Calendar, Clock, Zap, Plus, ArrowRight } from "lucide-react"

export function AgileMasterDashboard() {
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
                <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-red-800 rounded-lg flex items-center justify-center animate-glow">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <Badge className="status-success px-4 py-2">🎯 Agile Master Dashboard</Badge>
              </div>
              <h1 className="text-4xl font-bold text-gradient mb-2">Welcome back, Sarah!</h1>
              <p className="text-xl text-black dark:text-white opacity-80">
                Your teams are performing exceptionally well this sprint. Here's your intelligent overview.
              </p>
            </div>
            <div className="flex space-x-3">
              <Button className="btn-primary">
                <Plus className="w-4 h-4 mr-2" />
                New Sprint
              </Button>
              <Button variant="outline" className="glass border-gradient bg-transparent">
                <Calendar className="w-4 h-4 mr-2" />
                Schedule Meeting
              </Button>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Active Teams"
            value="12"
            change="+2 this month"
            trend="up"
            icon={Users}
            className="glass-card animate-float"
            style={{ animationDelay: "0.1s" }}
          />
          <MetricCard
            title="Sprint Velocity"
            value="87"
            change="+12% vs last sprint"
            trend="up"
            icon={TrendingUp}
            className="glass-card animate-float"
            style={{ animationDelay: "0.2s" }}
          />
          <MetricCard
            title="Completion Rate"
            value="94%"
            change="+5% improvement"
            trend="up"
            icon={Target}
            className="glass-card animate-float"
            style={{ animationDelay: "0.3s" }}
          />
          <MetricCard
            title="Burnout Risk"
            value="Low"
            change="2 team members flagged"
            trend="neutral"
            icon={AlertTriangle}
            className="glass-card animate-float"
            style={{ animationDelay: "0.4s" }}
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="glass-card animate-float" style={{ animationDelay: "0.5s" }}>
            <CardHeader>
              <CardTitle className="text-gradient flex items-center">
                <TrendingUp className="w-5 h-5 mr-2" />
                Sprint Progress
              </CardTitle>
              <CardDescription className="text-black dark:text-white opacity-80">
                Current sprint completion across all teams
              </CardDescription>
            </CardHeader>
            <CardContent>
              <SprintProgressChart />
            </CardContent>
          </Card>

          <Card className="glass-card animate-float" style={{ animationDelay: "0.6s" }}>
            <CardHeader>
              <CardTitle className="text-gradient flex items-center">
                <Target className="w-5 h-5 mr-2" />
                Team Velocity
              </CardTitle>
              <CardDescription className="text-black dark:text-white opacity-80">
                Story points completed over time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <VelocityChart />
            </CardContent>
          </Card>
        </div>

        {/* Team Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="glass-card animate-float" style={{ animationDelay: "0.7s" }}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-gradient flex items-center">
                      <Users className="w-5 h-5 mr-2" />
                      Team Performance
                    </CardTitle>
                    <CardDescription className="text-black dark:text-white opacity-80">
                      Real-time insights into team health and productivity
                    </CardDescription>
                  </div>
                  <Button variant="outline" className="glass border-gradient bg-transparent">
                    View All Teams
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      name: "Frontend Team Alpha",
                      members: 6,
                      velocity: 42,
                      burnout: "Low",
                      completion: 89,
                      status: "On Track",
                    },
                    {
                      name: "Backend Team Beta",
                      members: 5,
                      velocity: 38,
                      burnout: "Medium",
                      completion: 76,
                      status: "At Risk",
                    },
                    {
                      name: "Mobile Team Gamma",
                      members: 4,
                      velocity: 35,
                      burnout: "Low",
                      completion: 92,
                      status: "Ahead",
                    },
                  ].map((team, index) => (
                    <div key={index} className="glass p-4 rounded-lg hover:bg-white/20 transition-all duration-200">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h4 className="font-semibold text-black dark:text-white">{team.name}</h4>
                          <p className="text-sm text-black dark:text-white opacity-60">{team.members} members</p>
                        </div>
                        <Badge
                          className={
                            team.status === "On Track"
                              ? "status-success"
                              : team.status === "At Risk"
                                ? "status-warning"
                                : "status-info"
                          }
                        >
                          {team.status}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-black dark:text-white opacity-60">Velocity</p>
                          <p className="font-medium text-black dark:text-white">{team.velocity} pts</p>
                        </div>
                        <div>
                          <p className="text-black dark:text-white opacity-60">Burnout</p>
                          <p
                            className={`font-medium ${
                              team.burnout === "Low"
                                ? "text-green-600"
                                : team.burnout === "Medium"
                                  ? "text-yellow-600"
                                  : "text-red-600"
                            }`}
                          >
                            {team.burnout}
                          </p>
                        </div>
                        <div>
                          <p className="text-black dark:text-white opacity-60">Completion</p>
                          <div className="flex items-center space-x-2">
                            <Progress value={team.completion} className="flex-1 h-2" />
                            <span className="font-medium text-black dark:text-white">{team.completion}%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card className="glass-card animate-float" style={{ animationDelay: "0.8s" }}>
              <CardHeader>
                <CardTitle className="text-gradient flex items-center">
                  <AlertTriangle className="w-5 h-5 mr-2" />
                  Burnout Trends
                </CardTitle>
                <CardDescription className="text-black dark:text-white opacity-80">
                  AI-powered burnout prediction
                </CardDescription>
              </CardHeader>
              <CardContent>
                <BurnoutTrendChart />
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-black dark:text-white opacity-80">Team Health Score</span>
                    <Badge className="status-success">Excellent</Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-black dark:text-white opacity-80">Risk Level</span>
                    <Badge className="status-info">Low</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Recent Activities */}
        <Card className="glass-card animate-float" style={{ animationDelay: "0.9s" }}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-gradient flex items-center">
                  <Clock className="w-5 h-5 mr-2" />
                  Recent Activities & Insights
                </CardTitle>
                <CardDescription className="text-black dark:text-white opacity-80">
                  AI-generated insights and team updates
                </CardDescription>
              </div>
              <Button variant="outline" className="glass border-gradient bg-transparent">
                View All Activities
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  type: "insight",
                  title: "Sprint Velocity Optimization",
                  description:
                    "Frontend Team Alpha could increase velocity by 15% by redistributing tasks based on skill matrix",
                  time: "2 hours ago",
                  priority: "high",
                },
                {
                  type: "alert",
                  title: "Burnout Risk Detected",
                  description:
                    "John Doe (Backend Team Beta) showing signs of increased stress. Consider workload adjustment",
                  time: "4 hours ago",
                  priority: "medium",
                },
                {
                  type: "success",
                  title: "Sprint Goal Achieved",
                  description: "Mobile Team Gamma completed all sprint goals 2 days ahead of schedule",
                  time: "1 day ago",
                  priority: "low",
                },
              ].map((activity, index) => (
                <div key={index} className="glass p-4 rounded-lg hover:bg-white/20 transition-all duration-200">
                  <div className="flex items-start space-x-3">
                    <div
                      className={`w-2 h-2 rounded-full mt-2 ${
                        activity.priority === "high"
                          ? "bg-red-500"
                          : activity.priority === "medium"
                            ? "bg-yellow-500"
                            : "bg-green-500"
                      }`}
                    ></div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-medium text-black dark:text-white">{activity.title}</h4>
                        <span className="text-xs text-black dark:text-white opacity-60">{activity.time}</span>
                      </div>
                      <p className="text-sm text-black dark:text-white opacity-80">{activity.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
