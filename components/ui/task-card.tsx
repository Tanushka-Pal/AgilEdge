"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Play, Pause } from "lucide-react"
import { cn } from "@/lib/utils"

interface Task {
  id: string
  title: string
  description: string
  status: "todo" | "in-progress" | "review" | "done"
  priority: "low" | "medium" | "high"
  storyPoints: number
  timeSpent: number // in minutes
  estimatedTime: number // in minutes
}

interface TaskCardProps {
  task: Task
  isActive?: boolean
  onStartTimer?: () => void
  className?: string
}

export function TaskCard({ task, isActive = false, onStartTimer, className }: TaskCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "todo":
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
      case "in-progress":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300"
      case "review":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300"
      case "done":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "low":
        return "border-l-green-500"
      case "medium":
        return "border-l-yellow-500"
      case "high":
        return "border-l-red-500"
      default:
        return "border-l-gray-500"
    }
  }

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    if (hours > 0) {
      return `${hours}h ${mins}m`
    }
    return `${mins}m`
  }

  const progressPercentage = task.estimatedTime > 0 ? Math.min((task.timeSpent / task.estimatedTime) * 100, 100) : 0

  return (
    <Card
      className={cn(
        "border-l-4 hover:shadow-md transition-shadow",
        getPriorityColor(task.priority),
        isActive && "ring-2 ring-blue-500 ring-opacity-50",
        className
      )}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h4 className="font-medium text-sm mb-1">{task.title}</h4>
            <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">{task.description}</p>
          </div>
          <div className="flex items-center space-x-2 ml-4">
            <Badge className={getStatusColor(task.status)}>{task.status.replace("-", " ")}</Badge>
            <Badge variant="outline" className="text-xs">
              {task.storyPoints} SP
            </Badge>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-600 dark:text-gray-400">
              Time: {formatTime(task.timeSpent)} / {formatTime(task.estimatedTime)}
            </span>
            <span className="text-gray-600 dark:text-gray-400">{Math.round(progressPercentage)}%</span>
          </div>
          <Progress value={progressPercentage} className="h-1" />
        </div>

        <div className="flex items-center justify-between mt-3">
          <Badge
            variant="outline"
            className={cn(
              "text-xs",
              task.priority === "high" && "border-red-200 text-red-700 dark:border-red-800 dark:text-red-300",
              task.priority === "medium" &&
                "border-yellow-200 text-yellow-700 dark:border-yellow-800 dark:text-yellow-300",
              task.priority === "low" && "border-green-200 text-green-700 dark:border-green-800 dark:text-green-300",
            )}
          >
            {task.priority} priority
          </Badge>

          <Button size="sm" variant="ghost" className="h-6 px-2" onClick={onStartTimer}>
            {isActive ? (
              <>
                <Pause className="w-3 h-3 mr-1" />
                Pause
              </>
            ) : (
              <>
                <Play className="w-3 h-3 mr-1" />
                Start
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
