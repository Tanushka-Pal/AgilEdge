"use client"

import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, TrendingDown, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface MetricCardProps {
  title: string
  value: string
  change: string
  trend: "up" | "down" | "neutral"
  icon: LucideIcon
  variant?: "default" | "success" | "warning" | "danger"
  className?: string
  style?: React.CSSProperties
}

export function MetricCard({ 
  title, 
  value, 
  change, 
  trend, 
  icon: Icon, 
  variant = "default",
  className,
  style
}: MetricCardProps) {
  const variantClasses = {
    default: "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400",
    success: "bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400",
    warning: "bg-yellow-50 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400",
    danger: "bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400",
  }

  const getTrendIcon = () => {
    if (trend === "up") return <TrendingUp className="w-3 h-3" />
    if (trend === "down") return <TrendingDown className="w-3 h-3" />
    return null
  }

  const getTrendColor = () => {
    if (trend === "up") return "text-green-600 dark:text-green-400"
    if (trend === "down") return "text-red-600 dark:text-red-400"
    return "text-gray-600 dark:text-gray-400"
  }

  return (
    <Card className={cn(className)} style={style}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{title}</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{value}</p>
            <div className={cn("flex items-center text-xs", getTrendColor())}>
              {getTrendIcon()}
              <span className="ml-1">{change}</span>
            </div>
          </div>
          <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center", variantClasses[variant])}>
            <Icon className="w-6 h-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
