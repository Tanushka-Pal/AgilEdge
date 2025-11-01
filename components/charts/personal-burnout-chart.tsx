"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const data = [
  { week: "Week 1", wellness: 75, target: 70 },
  { week: "Week 2", wellness: 70, target: 70 },
  { week: "Week 3", wellness: 68, target: 70 },
  { week: "Week 4", wellness: 65, target: 70 },
]

export function PersonalBurnoutChart() {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
          <XAxis dataKey="week" className="text-gray-600 dark:text-gray-400" fontSize={12} />
          <YAxis className="text-gray-600 dark:text-gray-400" fontSize={12} domain={[0, 100]} />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--background))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "6px",
            }}
          />
          <Line type="monotone" dataKey="target" stroke="#94a3b8" strokeWidth={2} strokeDasharray="5 5" name="Target" />
          <Line type="monotone" dataKey="wellness" stroke="#10b981" strokeWidth={2} name="Your Wellness" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
