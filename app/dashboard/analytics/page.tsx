"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MetricCard } from "@/components/ui/metric-card"
import { TrendingUp, Users, Clock, Target, AlertTriangle, CheckCircle, Download } from "lucide-react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts"

// Mock data
const teamMetrics = {
  totalTeams: 3,
  totalMembers: 12,
  averageVelocity: 42,
  averageBurnout: 35,
  sprintSuccessRate: 85,
  blockedTasks: 3,
}

const velocityData = [
  { sprint: "Sprint 18", velocity: 32, commitment: 35, team1: 12, team2: 10, team3: 10 },
  { sprint: "Sprint 19", velocity: 28, commitment: 30, team1: 10, team2: 8, team3: 10 },
  { sprint: "Sprint 20", velocity: 35, commitment: 32, team1: 15, team2: 12, team3: 8 },
  { sprint: "Sprint 21", velocity: 40, commitment: 38, team1: 18, team2: 14, team3: 8 },
  { sprint: "Sprint 22", velocity: 38, commitment: 40, team1: 16, team2: 12, team3: 10 },
  { sprint: "Sprint 23", velocity: 42, commitment: 45, team1: 18, team2: 14, team3: 10 },
]

const burnoutData = [
  { week: "Week 1", overall: 25, frontend: 20, backend: 35, qa: 20 },
  { week: "Week 2", overall: 30, frontend: 25, backend: 40, qa: 25 },
  { week: "Week 3", overall: 35, frontend: 30, backend: 45, qa: 30 },
  { week: "Week 4", overall: 45, frontend: 40, backend: 55, qa: 40 },
  { week: "Week 5", overall: 50, frontend: 45, backend: 60, qa: 45 },
  { week: "Week 6", overall: 42, frontend: 35, backend: 55, qa: 35 },
  { week: "Week 7", overall: 38, frontend: 30, backend: 50, qa: 35 },
  { week: "Week 8", overall: 35, frontend: 25, backend: 45, qa: 35 },
]

const productivityData = [
  { month: "Oct", focusTime: 4.2, meetings: 2.8, interruptions: 1.5 },
  { month: "Nov", focusTime: 4.8, meetings: 2.5, interruptions: 1.2 },
  { month: "Dec", focusTime: 5.1, meetings: 2.3, interruptions: 1.0 },
  { month: "Jan", focusTime: 5.5, meetings: 2.0, interruptions: 0.8 },
]

const taskDistribution = [
  { name: "Development", value: 45, color: "#3b82f6" },
  { name: "Testing", value: 25, color: "#10b981" },
  { name: "Bug Fixes", value: 20, color: "#f59e0b" },
  { name: "Documentation", value: 10, color: "#8b5cf6" },
]

const sprintMetrics = [
  { sprint: "Sprint 19", planned: 30, completed: 28, success: 93 },
  { sprint: "Sprint 20", planned: 32, completed: 35, success: 109 },
  { sprint: "Sprint 21", planned: 38, completed: 40, success: 105 },
  { sprint: "Sprint 22", planned: 40, completed: 38, success: 95 },
  { sprint: "Sprint 23", planned: 45, completed: 42, success: 93 },
]

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("last-6-months")
  const [selectedTeam, setSelectedTeam] = useState("all")

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Analytics & Reports</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Comprehensive insights into team performance and project health
          </p>
        </div>
        <div className="flex space-x-3">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="last-month">Last Month</SelectItem>
              <SelectItem value="last-3-months">Last 3 Months</SelectItem>
              <SelectItem value="last-6-months">Last 6 Months</SelectItem>
              <SelectItem value="last-year">Last Year</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedTeam} onValueChange={setSelectedTeam}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Teams</SelectItem>
              <SelectItem value="frontend">Frontend Team</SelectItem>
              <SelectItem value="backend">Backend Team</SelectItem>
              <SelectItem value="qa">QA Team</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Team Velocity"
          value={teamMetrics.averageVelocity.toString()}
          change="+15% from last sprint"
          trend="up"
          icon={TrendingUp}
        />
        <MetricCard
          title="Sprint Success Rate"
          value={`${teamMetrics.sprintSuccessRate}%`}
          change="Consistent delivery"
          trend="up"
          icon={CheckCircle}
          variant="success"
        />
        <MetricCard
          title="Average Burnout"
          value={`${teamMetrics.averageBurnout}%`}
          change="Within healthy range"
          trend="up"
          icon={Users}
        />
        <MetricCard
          title="Blocked Tasks"
          value={teamMetrics.blockedTasks.toString()}
          change="2 resolved this week"
          trend="down"
          icon={AlertTriangle}
          variant="warning"
        />
      </div>

      {/* Main Analytics */}
      <Tabs defaultValue="performance" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="wellness">Team Wellness</TabsTrigger>
          <TabsTrigger value="productivity">Productivity</TabsTrigger>
          <TabsTrigger value="quality">Quality Metrics</TabsTrigger>
        </TabsList>

        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Team Velocity Trends</CardTitle>
                <CardDescription>Story points completed vs committed over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={velocityData}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
                      <XAxis dataKey="sprint" className="text-gray-600 dark:text-gray-400" fontSize={12} />
                      <YAxis className="text-gray-600 dark:text-gray-400" fontSize={12} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--background))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "6px",
                        }}
                      />
                      <Bar dataKey="commitment" fill="#e2e8f0" name="Commitment" />
                      <Bar dataKey="velocity" fill="#3b82f6" name="Velocity" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Sprint Success Rate</CardTitle>
                <CardDescription>Percentage of committed work completed</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={sprintMetrics}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
                      <XAxis dataKey="sprint" className="text-gray-600 dark:text-gray-400" fontSize={12} />
                      <YAxis className="text-gray-600 dark:text-gray-400" fontSize={12} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--background))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "6px",
                        }}
                      />
                      <Line type="monotone" dataKey="success" stroke="#10b981" strokeWidth={3} name="Success Rate %" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Team Velocity Breakdown</CardTitle>
              <CardDescription>Individual team contributions to overall velocity</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={velocityData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
                    <XAxis dataKey="sprint" className="text-gray-600 dark:text-gray-400" fontSize={12} />
                    <YAxis className="text-gray-600 dark:text-gray-400" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--background))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "6px",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="team1"
                      stackId="1"
                      stroke="#3b82f6"
                      fill="#3b82f6"
                      name="Frontend Team"
                    />
                    <Area
                      type="monotone"
                      dataKey="team2"
                      stackId="1"
                      stroke="#10b981"
                      fill="#10b981"
                      name="Backend Team"
                    />
                    <Area type="monotone" dataKey="team3" stackId="1" stroke="#f59e0b" fill="#f59e0b" name="QA Team" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="wellness" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Team Burnout Trends</CardTitle>
                <CardDescription>Burnout scores across teams over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={burnoutData}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
                      <XAxis dataKey="week" className="text-gray-600 dark:text-gray-400" fontSize={12} />
                      <YAxis className="text-gray-600 dark:text-gray-400" fontSize={12} domain={[0, 100]} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--background))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "6px",
                        }}
                      />
                      <Line type="monotone" dataKey="overall" stroke="#6b7280" strokeWidth={3} name="Overall Average" />
                      <Line type="monotone" dataKey="frontend" stroke="#3b82f6" strokeWidth={2} name="Frontend Team" />
                      <Line type="monotone" dataKey="backend" stroke="#ef4444" strokeWidth={2} name="Backend Team" />
                      <Line type="monotone" dataKey="qa" stroke="#10b981" strokeWidth={2} name="QA Team" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Wellness Indicators</CardTitle>
                <CardDescription>Key wellness metrics and alerts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600 dark:text-green-400">8</div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Low Risk Members</p>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">3</div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Medium Risk Members</p>
                    </div>
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-red-600 dark:text-red-400">1</div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">High Risk Members</p>
                    </div>
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">92%</div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Check-in Response Rate</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-medium">Recent Wellness Actions</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded">
                        <span className="text-sm">Team wellness survey sent</span>
                        <Badge variant="secondary">2 days ago</Badge>
                      </div>
                      <div className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded">
                        <span className="text-sm">1:1 scheduled with Alex</span>
                        <Badge variant="secondary">1 week ago</Badge>
                      </div>
                      <div className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded">
                        <span className="text-sm">Workload rebalanced</span>
                        <Badge variant="secondary">2 weeks ago</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="productivity" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Focus Time Trends</CardTitle>
                <CardDescription>Deep work hours vs meetings and interruptions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={productivityData}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
                      <XAxis dataKey="month" className="text-gray-600 dark:text-gray-400" fontSize={12} />
                      <YAxis className="text-gray-600 dark:text-gray-400" fontSize={12} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--background))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "6px",
                        }}
                      />
                      <Bar dataKey="focusTime" fill="#10b981" name="Focus Time (hrs)" />
                      <Bar dataKey="meetings" fill="#f59e0b" name="Meetings (hrs)" />
                      <Bar dataKey="interruptions" fill="#ef4444" name="Interruptions (hrs)" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Task Distribution</CardTitle>
                <CardDescription>How team time is allocated across different work types</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={taskDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {taskDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Productivity Insights</CardTitle>
              <CardDescription>Key findings and recommendations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                  <div className="flex items-center mb-2">
                    <TrendingUp className="w-4 h-4 text-green-600 mr-2" />
                    <span className="font-medium text-green-800 dark:text-green-200">Improvement</span>
                  </div>
                  <p className="text-sm text-green-700 dark:text-green-300">
                    Focus time increased by 31% over the last 4 months
                  </p>
                </div>

                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                  <div className="flex items-center mb-2">
                    <Clock className="w-4 h-4 text-blue-600 mr-2" />
                    <span className="font-medium text-blue-800 dark:text-blue-200">Efficiency</span>
                  </div>
                  <p className="text-sm text-blue-700 dark:text-blue-300">
                    Meeting time reduced by 28% through better scheduling
                  </p>
                </div>

                <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                  <div className="flex items-center mb-2">
                    <Target className="w-4 h-4 text-yellow-600 mr-2" />
                    <span className="font-medium text-yellow-800 dark:text-yellow-200">Opportunity</span>
                  </div>
                  <p className="text-sm text-yellow-700 dark:text-yellow-300">
                    Further reduce interruptions by implementing focus blocks
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="quality" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Bug Reports</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">23</div>
                <p className="text-xs text-green-600 dark:text-green-400">-30% from last month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Test Coverage</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">87%</div>
                <p className="text-xs text-blue-600 dark:text-blue-400">+12% from last month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Code Review Time</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">4.2h</div>
                <p className="text-xs text-green-600 dark:text-green-400">-1.3h from last month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Customer Satisfaction</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">4.6/5</div>
                <p className="text-xs text-green-600 dark:text-green-400">+0.3 from last month</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Quality Trends</CardTitle>
              <CardDescription>Bug reports and resolution time over the last 6 months</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={[
                      { month: "Aug", bugs: 45, resolved: 42, avgTime: 5.2 },
                      { month: "Sep", bugs: 38, resolved: 40, avgTime: 4.8 },
                      { month: "Oct", bugs: 32, resolved: 35, avgTime: 4.5 },
                      { month: "Nov", bugs: 28, resolved: 30, avgTime: 4.2 },
                      { month: "Dec", bugs: 25, resolved: 27, avgTime: 3.8 },
                      { month: "Jan", bugs: 23, resolved: 25, avgTime: 3.5 },
                    ]}
                  >
                    <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
                    <XAxis dataKey="month" className="text-gray-600 dark:text-gray-400" fontSize={12} />
                    <YAxis className="text-gray-600 dark:text-gray-400" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--background))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "6px",
                      }}
                    />
                    <Line type="monotone" dataKey="bugs" stroke="#ef4444" strokeWidth={2} name="Bug Reports" />
                    <Line type="monotone" dataKey="resolved" stroke="#10b981" strokeWidth={2} name="Bugs Resolved" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
