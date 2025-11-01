"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const data = [
  { sprint: "Sprint 18", velocity: 32, commitment: 35 },
  { sprint: "Sprint 19", velocity: 28, commitment: 30 },
  { sprint: "Sprint 20", velocity: 35, commitment: 32 },
  { sprint: "Sprint 21", velocity: 40, commitment: 38 },
  { sprint: "Sprint 22", velocity: 38, commitment: 40 },
  { sprint: "Sprint 23", velocity: 42, commitment: 45 },
]

export function VelocityChart() {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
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
          <Bar dataKey="commitment" fill="#e2e8f0" name="Commitment" />
          <Bar dataKey="velocity" fill="#3b82f6" name="Velocity" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
