"use client"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Mood = "happy" | "neutral" | "stressed" | "overwhelmed"

interface MoodSelectorProps {
  selected: Mood
  onSelect: (mood: Mood) => void
}

export function MoodSelector({ selected, onSelect }: MoodSelectorProps) {
  const moods: { value: Mood; emoji: string; label: string }[] = [
    { value: "happy", emoji: "😊", label: "Great" },
    { value: "neutral", emoji: "😐", label: "Okay" },
    { value: "stressed", emoji: "😟", label: "Stressed" },
    { value: "overwhelmed", emoji: "😫", label: "Overwhelmed" },
  ]

  return (
    <div className="flex space-x-2">
      {moods.map((mood) => (
        <Button
          key={mood.value}
          variant={selected === mood.value ? "default" : "outline"}
          size="sm"
          onClick={() => onSelect(mood.value)}
          className={cn(
            "flex flex-col items-center p-3 h-auto",
            selected === mood.value && "ring-2 ring-blue-500 ring-opacity-50",
          )}
        >
          <span className="text-lg mb-1">{mood.emoji}</span>
          <span className="text-xs">{mood.label}</span>
        </Button>
      ))}
    </div>
  )
}
