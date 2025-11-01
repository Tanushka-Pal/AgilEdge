"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Calendar, Plus, Brain, AlertTriangle, Target, Zap, CheckCircle, XCircle, Edit } from "lucide-react"

// Mock data
const currentSprint = {
  id: "sprint-23",
  name: "Sprint 23",
  startDate: "2024-01-15",
  endDate: "2024-01-29",
  status: "active",
  goal: "Complete user authentication and improve dashboard performance",
  totalStoryPoints: 85,
  completedStoryPoints: 58,
  teamCapacity: 68,
  daysRemaining: 5,
}

const sprintBacklog = [
  {
    id: "1",
    title: "Implement OAuth 2.0 authentication",
    description: "Add Google and GitHub OAuth integration",
    storyPoints: 13,
    priority: "high",
    assignee: "Sarah Johnson",
    status: "in-progress",
    epic: "Authentication System",
  },
  {
    id: "2",
    title: "Optimize dashboard loading performance",
    description: "Reduce initial load time by implementing lazy loading",
    storyPoints: 8,
    priority: "high",
    assignee: "Mike Chen",
    status: "done",
    epic: "Performance Improvements",
  },
  {
    id: "3",
    title: "Add user profile management",
    description: "Allow users to update their profile information",
    storyPoints: 5,
    priority: "medium",
    assignee: "Emily Davis",
    status: "todo",
    epic: "User Management",
  },
  {
    id: "4",
    title: "Implement password reset functionality",
    description: "Email-based password reset with secure tokens",
    storyPoints: 8,
    priority: "medium",
    assignee: "Alex Rodriguez",
    status: "in-progress",
    epic: "Authentication System",
  },
  {
    id: "5",
    title: "Add unit tests for API endpoints",
    description: "Achieve 80% test coverage for authentication APIs",
    storyPoints: 13,
    priority: "low",
    assignee: "Lisa Wang",
    status: "todo",
    epic: "Quality Assurance",
  },
]

const upcomingSprints = [
  {
    id: "sprint-24",
    name: "Sprint 24",
    startDate: "2024-01-30",
    endDate: "2024-02-13",
    status: "planned",
    plannedStoryPoints: 72,
    teamCapacity: 68,
  },
  {
    id: "sprint-25",
    name: "Sprint 25",
    startDate: "2024-02-14",
    endDate: "2024-02-28",
    status: "draft",
    plannedStoryPoints: 0,
    teamCapacity: 68,
  },
]

const aiRecommendations = [
  {
    type: "capacity",
    severity: "warning",
    title: "Team Overcommitted",
    description: "Current sprint is 25% over recommended capacity. Consider moving 17 story points to next sprint.",
    action: "Rebalance Sprint",
  },
  {
    type: "velocity",
    severity: "info",
    title: "Velocity Trend",
    description: "Team velocity has increased 15% over last 3 sprints. Consider increasing capacity estimates.",
    action: "Update Estimates",
  },
  {
    type: "burnout",
    severity: "error",
    title: "Burnout Risk",
    description: "Alex Rodriguez showing high burnout (80%). Recommend reducing workload by 30%.",
    action: "Reassign Tasks",
  },
]

export default function SprintPlanningPage() {
  const [selectedSprint, setSelectedSprint] = useState(currentSprint)
  const [isCreateSprintOpen, setIsCreateSprintOpen] = useState(false)
  const [isAddStoryOpen, setIsAddStoryOpen] = useState(false)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "todo":
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
      case "in-progress":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300"
      case "done":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-red-600 dark:text-red-400"
      case "medium":
        return "text-yellow-600 dark:text-yellow-400"
      case "low":
        return "text-green-600 dark:text-green-400"
      default:
        return "text-gray-600"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Sprint Planning</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">AI-powered sprint planning with capacity optimization</p>
        </div>
        <div className="flex space-x-3">
          <Dialog open={isCreateSprintOpen} onOpenChange={setIsCreateSprintOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Create Sprint
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Create New Sprint</DialogTitle>
                <DialogDescription>Set up a new sprint with goals and timeline</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="sprintName">Sprint Name</Label>
                  <Input id="sprintName" placeholder="Sprint 24" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="startDate">Start Date</Label>
                    <Input id="startDate" type="date" />
                  </div>
                  <div>
                    <Label htmlFor="endDate">End Date</Label>
                    <Input id="endDate" type="date" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="sprintGoal">Sprint Goal</Label>
                  <Textarea id="sprintGoal" placeholder="What do you want to achieve in this sprint?" />
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsCreateSprintOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setIsCreateSprintOpen(false)}>Create Sprint</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          <Button variant="outline">
            <Brain className="w-4 h-4 mr-2" />
            AI Optimize
          </Button>
        </div>
      </div>

      {/* AI Recommendations */}
      <Card className="border-blue-200 dark:border-blue-800">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Brain className="w-5 h-5 mr-2 text-blue-600" />
            AI Planning Assistant
          </CardTitle>
          <CardDescription>Intelligent recommendations based on team capacity and historical data</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {aiRecommendations.map((rec, index) => (
              <div
                key={index}
                className={`p-3 rounded-lg border ${
                  rec.severity === "error"
                    ? "bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-800"
                    : rec.severity === "warning"
                      ? "bg-yellow-50 border-yellow-200 dark:bg-yellow-900/20 dark:border-yellow-800"
                      : "bg-blue-50 border-blue-200 dark:bg-blue-900/20 dark:border-blue-800"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-1">
                      {rec.severity === "error" && <XCircle className="w-4 h-4 text-red-600 mr-2" />}
                      {rec.severity === "warning" && <AlertTriangle className="w-4 h-4 text-yellow-600 mr-2" />}
                      {rec.severity === "info" && <CheckCircle className="w-4 h-4 text-blue-600 mr-2" />}
                      <h4 className="font-medium text-sm">{rec.title}</h4>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{rec.description}</p>
                  </div>
                  <Button size="sm" variant="outline">
                    {rec.action}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Sprint Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Sprint Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Completed</span>
                <span>
                  {currentSprint.completedStoryPoints}/{currentSprint.totalStoryPoints} SP
                </span>
              </div>
              <Progress value={(currentSprint.completedStoryPoints / currentSprint.totalStoryPoints) * 100} />
              <p className="text-xs text-gray-600 dark:text-gray-400">
                {Math.round((currentSprint.completedStoryPoints / currentSprint.totalStoryPoints) * 100)}% complete
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Team Capacity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Utilized</span>
                <span>
                  {currentSprint.totalStoryPoints}/{currentSprint.teamCapacity} SP
                </span>
              </div>
              <Progress
                value={(currentSprint.totalStoryPoints / currentSprint.teamCapacity) * 100}
                className={currentSprint.totalStoryPoints > currentSprint.teamCapacity ? "bg-red-100" : ""}
              />
              <p
                className={`text-xs ${
                  currentSprint.totalStoryPoints > currentSprint.teamCapacity
                    ? "text-red-600 dark:text-red-400"
                    : "text-gray-600 dark:text-gray-400"
                }`}
              >
                {currentSprint.totalStoryPoints > currentSprint.teamCapacity ? "Overcommitted" : "Within capacity"}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Days Remaining</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currentSprint.daysRemaining}</div>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              Until {new Date(currentSprint.endDate).toLocaleDateString()}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Velocity Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">+15%</div>
            <p className="text-xs text-gray-600 dark:text-gray-400">vs last 3 sprints</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="current" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="current">Current Sprint</TabsTrigger>
          <TabsTrigger value="backlog">Product Backlog</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming Sprints</TabsTrigger>
        </TabsList>

        <TabsContent value="current" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center">
                    <Calendar className="w-5 h-5 mr-2" />
                    {currentSprint.name}
                  </CardTitle>
                  <CardDescription>{currentSprint.goal}</CardDescription>
                </div>
                <Badge variant="secondary">{currentSprint.status}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {sprintBacklog.map((story) => (
                  <div key={story.id} className="border rounded-lg p-4 hover:shadow-sm transition-shadow">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h4 className="font-medium">{story.title}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{story.description}</p>
                      </div>
                      <div className="flex items-center space-x-2 ml-4">
                        <Badge className={getStatusColor(story.status)}>{story.status.replace("-", " ")}</Badge>
                        <Badge variant="outline">{story.storyPoints} SP</Badge>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-4">
                        <span className={`font-medium ${getPriorityColor(story.priority)}`}>
                          {story.priority.toUpperCase()} PRIORITY
                        </span>
                        <span className="text-gray-600 dark:text-gray-400">Epic: {story.epic}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-600 dark:text-gray-400">Assigned to: {story.assignee}</span>
                        <Button size="sm" variant="ghost">
                          <Edit className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="backlog" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Product Backlog</CardTitle>
                <Dialog open={isAddStoryOpen} onOpenChange={setIsAddStoryOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="w-4 h-4 mr-2" />
                      Add Story
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add User Story</DialogTitle>
                      <DialogDescription>Create a new user story for the product backlog</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="storyTitle">Story Title</Label>
                        <Input id="storyTitle" placeholder="As a user, I want to..." />
                      </div>
                      <div>
                        <Label htmlFor="storyDescription">Description</Label>
                        <Textarea id="storyDescription" placeholder="Detailed description of the story" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="storyPoints">Story Points</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select points" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1">1</SelectItem>
                              <SelectItem value="2">2</SelectItem>
                              <SelectItem value="3">3</SelectItem>
                              <SelectItem value="5">5</SelectItem>
                              <SelectItem value="8">8</SelectItem>
                              <SelectItem value="13">13</SelectItem>
                              <SelectItem value="21">21</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="priority">Priority</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select priority" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="high">High</SelectItem>
                              <SelectItem value="medium">Medium</SelectItem>
                              <SelectItem value="low">Low</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="epic">Epic</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select epic" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="auth">Authentication System</SelectItem>
                            <SelectItem value="performance">Performance Improvements</SelectItem>
                            <SelectItem value="user-mgmt">User Management</SelectItem>
                            <SelectItem value="qa">Quality Assurance</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="flex justify-end space-x-2">
                        <Button variant="outline" onClick={() => setIsAddStoryOpen(false)}>
                          Cancel
                        </Button>
                        <Button onClick={() => setIsAddStoryOpen(false)}>Add Story</Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                <Target className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Product backlog items would be displayed here</p>
                <p className="text-sm">Drag and drop to prioritize stories</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="upcoming" className="space-y-6">
          <div className="grid gap-6">
            {upcomingSprints.map((sprint) => (
              <Card key={sprint.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>{sprint.name}</CardTitle>
                      <CardDescription>
                        {new Date(sprint.startDate).toLocaleDateString()} -{" "}
                        {new Date(sprint.endDate).toLocaleDateString()}
                      </CardDescription>
                    </div>
                    <Badge variant={sprint.status === "planned" ? "default" : "secondary"}>{sprint.status}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Planned Story Points</p>
                      <p className="text-2xl font-bold">{sprint.plannedStoryPoints}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Team Capacity</p>
                      <p className="text-2xl font-bold">{sprint.teamCapacity}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Capacity Utilization</p>
                      <p className="text-2xl font-bold">
                        {sprint.plannedStoryPoints > 0
                          ? Math.round((sprint.plannedStoryPoints / sprint.teamCapacity) * 100)
                          : 0}
                        %
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex space-x-2">
                    <Button size="sm" variant="outline">
                      <Edit className="w-4 h-4 mr-2" />
                      Plan Sprint
                    </Button>
                    <Button size="sm" variant="outline">
                      <Zap className="w-4 h-4 mr-2" />
                      AI Suggest
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
