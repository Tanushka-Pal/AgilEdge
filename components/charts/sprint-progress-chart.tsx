"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const data = [
  { day: "Day 1", planned: 0, actual: 0 },
  { day: "Day 2", planned: 8, actual: 5 },
  { day: "Day 3", planned: 16, actual: 12 },
  { day: "Day 4", planned: 24, actual: 20 },
  { day: "Day 5", planned: 32, actual: 28 },
  { day: "Day 6", planned: 40, actual: 35 },
  { day: "Day 7", planned: 48, actual: 42 },
  { day: "Day 8", planned: 56, actual: 50 },
  { day: "Day 9", planned: 64, actual: 58 },
  { day: "Day 10", planned: 72, actual: 68 },
]

export function SprintProgressChart() {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
          <XAxis dataKey="day" className="text-gray-600 dark:text-gray-400" fontSize={12} />
          <YAxis className="text-gray-600 dark:text-gray-400" fontSize={12} />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--background))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "6px",
            }}
          />
          <Line
            type="monotone"
            dataKey="planned"
            stroke="#94a3b8"
            strokeWidth={2}
            strokeDasharray="5 5"
            name="Planned"
          />
          <Line type="monotone" dataKey="actual" stroke="#3b82f6" strokeWidth={2} name="Actual" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
