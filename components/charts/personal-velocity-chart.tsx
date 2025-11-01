"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const data = [
  { sprint: "Sprint 18", velocity: 15, average: 16 },
  { sprint: "Sprint 19", velocity: 12, average: 16 },
  { sprint: "Sprint 20", velocity: 18, average: 16 },
  { sprint: "Sprint 21", velocity: 20, average: 16 },
  { sprint: "Sprint 22", velocity: 16, average: 16 },
  { sprint: "Sprint 23", velocity: 18, average: 16 },
]

export function PersonalVelocityChart() {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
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
          <Line
            type="monotone"
            dataKey="average"
            stroke="#94a3b8"
            strokeWidth={2}
            strokeDasharray="5 5"
            name="Team Average"
          />
          <Line type="monotone" dataKey="velocity" stroke="#10b981" strokeWidth={2} name="Your Velocity" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
