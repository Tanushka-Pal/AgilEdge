"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BurnoutGauge } from "./burnout-gauge"
import { MessageSquare, Clock } from "lucide-react"

interface TeamMember {
  id: string
  name: string
  role: string
  burnoutScore: number
  storyPointsCompleted: number
  storyPointsAssigned: number
  overtimeHours: number
  mood: "happy" | "neutral" | "stressed" | "overwhelmed"
}

interface TeamMemberCardProps {
  member: TeamMember
}

export function TeamMemberCard({ member }: TeamMemberCardProps) {
  const getMoodEmoji = (mood: string) => {
    switch (mood) {
      case "happy":
        return "😊"
      case "neutral":
        return "😐"
      case "stressed":
        return "😟"
      case "overwhelmed":
        return "😫"
      default:
        return "😐"
    }
  }

  const getBurnoutVariant = (score: number) => {
    if (score <= 30) return "success"
    if (score <= 60) return "warning"
    return "danger"
  }

  const completionRate = Math.round((member.storyPointsCompleted / member.storyPointsAssigned) * 100)

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center mb-1">
              <h4 className="font-medium text-sm">{member.name}</h4>
              <span className="ml-2 text-lg">{getMoodEmoji(member.mood)}</span>
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">{member.role}</p>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="text-xs">
                {member.storyPointsCompleted}/{member.storyPointsAssigned} SP
              </Badge>
              {member.overtimeHours > 0 && (
                <Badge variant="secondary" className="text-xs">
                  <Clock className="w-3 h-3 mr-1" />+{member.overtimeHours}h
                </Badge>
              )}
            </div>
          </div>
          <BurnoutGauge value={member.burnoutScore} size="small" />
        </div>

        <div className="flex items-center justify-between">
          <div className="text-xs text-gray-600 dark:text-gray-400">{completionRate}% sprint progress</div>
          <Button size="sm" variant="ghost" className="h-6 px-2">
            <MessageSquare className="w-3 h-3 mr-1" />
            Chat
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
