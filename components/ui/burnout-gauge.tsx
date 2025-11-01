"use client"

import { cn } from "@/lib/utils"

interface BurnoutGaugeProps {
  value: number // 0-100
  size?: "small" | "medium" | "large"
  className?: string
}

export function BurnoutGauge({ value, size = "medium", className }: BurnoutGaugeProps) {
  const sizeClasses = {
    small: "w-16 h-16",
    medium: "w-24 h-24",
    large: "w-32 h-32",
  }

  const textSizeClasses = {
    small: "text-xs",
    medium: "text-sm",
    large: "text-lg",
  }

  const getColor = (value: number) => {
    if (value <= 30) return "text-green-600"
    if (value <= 60) return "text-yellow-600"
    return "text-red-600"
  }

  const getBackgroundColor = (value: number) => {
    if (value <= 30) return "stroke-green-500"
    if (value <= 60) return "stroke-yellow-500"
    return "stroke-red-500"
  }

  const circumference = 2 * Math.PI * 45
  const strokeDasharray = circumference
  const strokeDashoffset = circumference - (value / 100) * circumference

  const getRiskLevel = (value: number) => {
    if (value <= 30) return "Low Risk"
    if (value <= 60) return "Medium Risk"
    return "High Risk"
  }

  return (
    <div className={cn("relative", sizeClasses[size], className)}>
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
        {/* Background circle */}
        <circle
          cx="50"
          cy="50"
          r="45"
          stroke="currentColor"
          strokeWidth="8"
          fill="transparent"
          className="text-gray-200 dark:text-gray-700"
        />
        {/* Progress circle */}
        <circle
          cx="50"
          cy="50"
          r="45"
          stroke="currentColor"
          strokeWidth="8"
          fill="transparent"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          className={cn("transition-all duration-500 ease-in-out", getBackgroundColor(value))}
          strokeLinecap="round"
        />
      </svg>

      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={cn("font-bold", getColor(value), textSizeClasses[size])}>{value}%</span>
        {size !== "small" && (
          <span className={cn("text-xs text-gray-500 dark:text-gray-400 mt-1")}>{getRiskLevel(value)}</span>
        )}
      </div>
    </div>
  )
}
