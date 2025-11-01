"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { TaskCard } from "@/components/ui/task-card"
import { Play, Pause, CheckCircle, Clock, AlertCircle } from "lucide-react"

interface Task {
  id: string
  title: string
  description: string
  status: "todo" | "in-progress" | "review" | "done"
  priority: "low" | "medium" | "high" | "urgent"
  storyPoints: number
  timeSpent: number
  estimatedTime: number
  assignee: string
  dueDate: string
}

const mockTasks: Task[] = [
  {
    id: "1",
    title: "Implement user authentication",
    description: "Add login and registration functionality with NextAuth",
    status: "in-progress",
    priority: "high",
    storyPoints: 8,
    timeSpent: 240,
    estimatedTime: 480,
    assignee: "John Doe",
    dueDate: "2024-01-15"
  },
  {
    id: "2",
    title: "Design dashboard layout",
    description: "Create responsive dashboard with sidebar navigation",
    status: "done",
    priority: "medium",
    storyPoints: 5,
    timeSpent: 180,
    estimatedTime: 240,
    assignee: "John Doe",
    dueDate: "2024-01-10"
  },
  {
    id: "3",
    title: "Add task management",
    description: "Implement CRUD operations for tasks",
    status: "todo",
    priority: "high",
    storyPoints: 13,
    timeSpent: 0,
    estimatedTime: 600,
    assignee: "John Doe",
    dueDate: "2024-01-20"
  },
  {
    id: "4",
    title: "Setup database schema",
    description: "Create Prisma schema for all entities",
    status: "review",
    priority: "urgent",
    storyPoints: 3,
    timeSpent: 120,
    estimatedTime: 180,
    assignee: "John Doe",
    dueDate: "2024-01-12"
  }
]

export default function TasksPage() {
  const [activeTask, setActiveTask] = useState<string | null>(null)
  const [tasks, setTasks] = useState<Task[]>(mockTasks)

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent": return "border-red-500 bg-red-50"
      case "high": return "border-orange-500 bg-orange-50"
      case "medium": return "border-yellow-500 bg-yellow-50"
      case "low": return "border-green-500 bg-green-50"
      default: return "border-gray-500 bg-gray-50"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "done": return "bg-green-100 text-green-800"
      case "in-progress": return "bg-blue-100 text-blue-800"
      case "review": return "bg-yellow-100 text-yellow-800"
      case "todo": return "bg-gray-100 text-gray-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const startTask = (taskId: string) => {
    setActiveTask(taskId)
  }

  const pauseTask = () => {
    setActiveTask(null)
  }

  const completeTask = (taskId: string) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, status: "done" as const } : task
    ))
  }

  const totalTasks = tasks.length
  const completedTasks = tasks.filter(task => task.status === "done").length
  const inProgressTasks = tasks.filter(task => task.status === "in-progress").length
  const todoTasks = tasks.filter(task => task.status === "todo").length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gradient">My Tasks</h1>
          <p className="text-muted-foreground">Manage and track your assigned tasks</p>
        </div>
        <Button className="glass border-gradient">
          <Play className="w-4 h-4 mr-2" />
          Start Sprint
        </Button>
      </div>

      {/* Task Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="glass-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalTasks}</div>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{completedTasks}</div>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{inProgressTasks}</div>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">To Do</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-600">{todoTasks}</div>
          </CardContent>
        </Card>
      </div>

      {/* Active Task Timer */}
      {activeTask && (
        <Card className="glass-card border-blue-500">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Clock className="w-5 h-5 mr-2 text-blue-600" />
              Active Task Timer
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">
                  {tasks.find(t => t.id === activeTask)?.title}
                </p>
                <p className="text-sm text-muted-foreground">
                  Time spent: 2h 15m
                </p>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" onClick={pauseTask}>
                  <Pause className="w-4 h-4 mr-1" />
                  Pause
                </Button>
                <Button size="sm" onClick={() => completeTask(activeTask)}>
                  <CheckCircle className="w-4 h-4 mr-1" />
                  Complete
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Task List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">All Tasks</h2>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">Filter</Button>
            <Button variant="outline" size="sm">Sort</Button>
          </div>
        </div>

        <div className="grid gap-4">
          {tasks.map((task) => (
            <Card key={task.id} className={`glass-card ${getPriorityColor(task.priority)}`}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <CardTitle className="text-lg">{task.title}</CardTitle>
                      <Badge className={getStatusColor(task.status)}>
                        {task.status.replace("-", " ")}
                      </Badge>
                      <Badge variant="outline">
                        {task.priority}
                      </Badge>
                    </div>
                    <CardDescription>{task.description}</CardDescription>
                  </div>
                  <div className="flex items-center space-x-2">
                    {task.status === "in-progress" && activeTask === task.id ? (
                      <Button variant="outline" size="sm" onClick={pauseTask}>
                        <Pause className="w-4 h-4" />
                      </Button>
                    ) : (
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => startTask(task.id)}
                        disabled={task.status === "done"}
                      >
                        <Play className="w-4 h-4" />
                      </Button>
                    )}
                    {task.status !== "done" && (
                      <Button 
                        size="sm" 
                        onClick={() => completeTask(task.id)}
                      >
                        <CheckCircle className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Story Points:</span>
                    <p className="font-medium">{task.storyPoints}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Time Spent:</span>
                    <p className="font-medium">{Math.floor(task.timeSpent / 60)}h {task.timeSpent % 60}m</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Estimated:</span>
                    <p className="font-medium">{Math.floor(task.estimatedTime / 60)}h {task.estimatedTime % 60}m</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Due Date:</span>
                    <p className="font-medium">{task.dueDate}</p>
                  </div>
                </div>
                <div className="mt-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Progress</span>
                    <span>{Math.round((task.timeSpent / task.estimatedTime) * 100)}%</span>
                  </div>
                  <Progress value={(task.timeSpent / task.estimatedTime) * 100} className="h-2" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
} 