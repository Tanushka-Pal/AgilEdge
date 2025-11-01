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
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Target,
  Plus,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Users,
  BarChart3,
  Edit,
  Link,
  Unlink,
} from "lucide-react"

// Mock data
const objectives = [
  {
    id: "obj-1",
    title: "Improve Product Quality",
    description: "Enhance overall product quality and reduce customer-reported issues",
    owner: "Engineering Team",
    quarter: "Q1 2024",
    progress: 75,
    status: "on-track",
    keyResults: [
      {
        id: "kr-1",
        title: "Reduce bug reports by 30%",
        target: 30,
        current: 35,
        unit: "% reduction",
        progress: 100,
        status: "completed",
      },
      {
        id: "kr-2",
        title: "Implement automated testing coverage",
        target: 90,
        current: 75,
        unit: "% coverage",
        progress: 83,
        status: "on-track",
      },
      {
        id: "kr-3",
        title: "Achieve customer satisfaction score",
        target: 4.5,
        current: 4.2,
        unit: "/5.0 rating",
        progress: 93,
        status: "on-track",
      },
    ],
    linkedEpics: [
      { id: "epic-1", name: "Quality Assurance Framework", progress: 80 },
      { id: "epic-2", name: "Automated Testing Suite", progress: 70 },
    ],
  },
  {
    id: "obj-2",
    title: "Increase Team Productivity",
    description: "Optimize development processes and reduce context switching",
    owner: "Product Team",
    quarter: "Q1 2024",
    progress: 60,
    status: "at-risk",
    keyResults: [
      {
        id: "kr-4",
        title: "Reduce context switching by 25%",
        target: 25,
        current: 30,
        unit: "% reduction",
        progress: 100,
        status: "completed",
      },
      {
        id: "kr-5",
        title: "Implement focus time blocks",
        target: 4,
        current: 2.5,
        unit: "hours/day",
        progress: 63,
        status: "behind",
      },
      {
        id: "kr-6",
        title: "Increase deployment frequency",
        target: 10,
        current: 6,
        unit: "deploys/week",
        progress: 60,
        status: "behind",
      },
    ],
    linkedEpics: [
      { id: "epic-3", name: "Developer Experience", progress: 45 },
      { id: "epic-4", name: "CI/CD Pipeline", progress: 55 },
    ],
  },
  {
    id: "obj-3",
    title: "Enhance User Experience",
    description: "Improve user satisfaction and engagement metrics",
    owner: "Design Team",
    quarter: "Q1 2024",
    progress: 40,
    status: "behind",
    keyResults: [
      {
        id: "kr-7",
        title: "Improve page load speed",
        target: 2,
        current: 3.5,
        unit: "seconds",
        progress: 30,
        status: "behind",
      },
      {
        id: "kr-8",
        title: "Increase user engagement",
        target: 25,
        current: 15,
        unit: "% increase",
        progress: 60,
        status: "on-track",
      },
    ],
    linkedEpics: [
      { id: "epic-5", name: "Performance Optimization", progress: 30 },
      { id: "epic-6", name: "UI/UX Improvements", progress: 50 },
    ],
  },
]

const unlinkedTasks = [
  { id: "task-1", name: "Implement dark mode", storyPoints: 8, status: "in-progress" },
  { id: "task-2", name: "Add notification system", storyPoints: 13, status: "todo" },
  { id: "task-3", name: "Optimize database queries", storyPoints: 5, status: "todo" },
  { id: "task-4", name: "Update documentation", storyPoints: 3, status: "todo" },
]

export default function OKRsPage() {
  const [selectedObjective, setSelectedObjective] = useState(objectives[0])
  const [isCreateOKROpen, setIsCreateOKROpen] = useState(false)
  const [isLinkTaskOpen, setIsLinkTaskOpen] = useState(false)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300"
      case "on-track":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300"
      case "at-risk":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300"
      case "behind":
        return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4" />
      case "on-track":
        return <TrendingUp className="w-4 h-4" />
      case "at-risk":
        return <AlertTriangle className="w-4 h-4" />
      case "behind":
        return <Clock className="w-4 h-4" />
      default:
        return <Clock className="w-4 h-4" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">OKR Alignment</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Track objectives, key results, and their alignment with development work
          </p>
        </div>
        <div className="flex space-x-3">
          <Dialog open={isCreateOKROpen} onOpenChange={setIsCreateOKROpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Create OKR
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Create New OKR</DialogTitle>
                <DialogDescription>Define a new objective with key results</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="objective">Objective</Label>
                  <Input id="objective" placeholder="What do you want to achieve?" />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" placeholder="Detailed description of the objective" />
                </div>
                <div>
                  <Label htmlFor="owner">Owner</Label>
                  <Input id="owner" placeholder="Team or person responsible" />
                </div>
                <div>
                  <Label htmlFor="quarter">Quarter</Label>
                  <Input id="quarter" placeholder="Q1 2024" />
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsCreateOKROpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setIsCreateOKROpen(false)}>Create OKR</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          <Button variant="outline">
            <BarChart3 className="w-4 h-4 mr-2" />
            View Reports
          </Button>
        </div>
      </div>

      {/* OKR Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {objectives.map((objective) => (
          <Card
            key={objective.id}
            className={`cursor-pointer transition-all hover:shadow-lg ${
              selectedObjective.id === objective.id ? "ring-2 ring-blue-500" : ""
            }`}
            onClick={() => setSelectedObjective(objective)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg">{objective.title}</CardTitle>
                  <CardDescription className="mt-1">{objective.description}</CardDescription>
                </div>
                <Badge className={getStatusColor(objective.status)}>
                  {getStatusIcon(objective.status)}
                  <span className="ml-1">{objective.status.replace("-", " ")}</span>
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Progress</span>
                    <span>{objective.progress}%</span>
                  </div>
                  <Progress value={objective.progress} className="h-2" />
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
                  <span className="flex items-center">
                    <Users className="w-4 h-4 mr-1" />
                    {objective.owner}
                  </span>
                  <span>{objective.quarter}</span>
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {objective.keyResults.length} Key Results • {objective.linkedEpics.length} Linked Epics
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Detailed View */}
      <Tabs defaultValue="details" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="details">Objective Details</TabsTrigger>
          <TabsTrigger value="alignment">Epic Alignment</TabsTrigger>
          <TabsTrigger value="unlinked">Unlinked Tasks</TabsTrigger>
        </TabsList>

        <TabsContent value="details" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center">
                    <Target className="w-5 h-5 mr-2" />
                    {selectedObjective.title}
                  </CardTitle>
                  <CardDescription>{selectedObjective.description}</CardDescription>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge className={getStatusColor(selectedObjective.status)}>
                    {getStatusIcon(selectedObjective.status)}
                    <span className="ml-1">{selectedObjective.status.replace("-", " ")}</span>
                  </Badge>
                  <Button size="sm" variant="outline">
                    <Edit className="w-4 h-4 mr-2" />
                    Edit
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Owner</p>
                  <p className="font-medium">{selectedObjective.owner}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Quarter</p>
                  <p className="font-medium">{selectedObjective.quarter}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Overall Progress</p>
                  <p className="font-medium">{selectedObjective.progress}%</p>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-4">Key Results</h4>
                <div className="space-y-4">
                  {selectedObjective.keyResults.map((kr) => (
                    <div key={kr.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h5 className="font-medium">{kr.title}</h5>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            Target: {kr.target} {kr.unit} | Current: {kr.current} {kr.unit}
                          </p>
                        </div>
                        <Badge className={getStatusColor(kr.status)}>
                          {getStatusIcon(kr.status)}
                          <span className="ml-1">{kr.status}</span>
                        </Badge>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>{kr.progress}%</span>
                        </div>
                        <Progress value={kr.progress} className="h-2" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="alignment" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center">
                  <Link className="w-5 h-5 mr-2" />
                  Epic Alignment
                </CardTitle>
                <Button size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Link Epic
                </Button>
              </div>
              <CardDescription>Epics and stories aligned with {selectedObjective.title}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {selectedObjective.linkedEpics.map((epic) => (
                  <div key={epic.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium">{epic.name}</h4>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-600 dark:text-gray-400">{epic.progress}% complete</span>
                        <Button size="sm" variant="ghost">
                          <Unlink className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                    <Progress value={epic.progress} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Alignment Impact</CardTitle>
              <CardDescription>How well your development work aligns with objectives</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400">85%</div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Stories Aligned</p>
                </div>
                <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">12</div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Linked Epics</p>
                </div>
                <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">4</div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Unlinked Tasks</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="unlinked" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center">
                    <Unlink className="w-5 h-5 mr-2" />
                    Unlinked Tasks
                  </CardTitle>
                  <CardDescription>Development tasks not aligned with any objective</CardDescription>
                </div>
                <Dialog open={isLinkTaskOpen} onOpenChange={setIsLinkTaskOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm">
                      <Link className="w-4 h-4 mr-2" />
                      Link Tasks
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Link Tasks to Objective</DialogTitle>
                      <DialogDescription>Connect unlinked tasks to relevant objectives</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label>Select Tasks</Label>
                        <div className="space-y-2 mt-2">
                          {unlinkedTasks.map((task) => (
                            <div key={task.id} className="flex items-center space-x-2">
                              <input type="checkbox" id={task.id} className="rounded" />
                              <label htmlFor={task.id} className="text-sm flex-1">
                                {task.name} ({task.storyPoints} SP)
                              </label>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <Label>Link to Objective</Label>
                        <select className="w-full mt-1 p-2 border rounded-md">
                          {objectives.map((obj) => (
                            <option key={obj.id} value={obj.id}>
                              {obj.title}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="flex justify-end space-x-2">
                        <Button variant="outline" onClick={() => setIsLinkTaskOpen(false)}>
                          Cancel
                        </Button>
                        <Button onClick={() => setIsLinkTaskOpen(false)}>Link Tasks</Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {unlinkedTasks.map((task) => (
                  <div key={task.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-medium">{task.name}</h4>
                      <div className="flex items-center space-x-2 mt-1">
                        <Badge variant="outline">{task.storyPoints} SP</Badge>
                        <Badge className={getStatusColor(task.status)}>{task.status.replace("-", " ")}</Badge>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">
                      <Link className="w-3 h-3 mr-1" />
                      Link
                    </Button>
                  </div>
                ))}
              </div>

              {unlinkedTasks.length === 0 && (
                <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                  <Target className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>All tasks are aligned with objectives! 🎉</p>
                  <p className="text-sm">Great job maintaining strategic alignment</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
