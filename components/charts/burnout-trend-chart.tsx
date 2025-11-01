"use client"

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const data = [
  { week: "Week 1", burnout: 25, threshold: 60 },
  { week: "Week 2", burnout: 30, threshold: 60 },
  { week: "Week 3", burnout: 35, threshold: 60 },
  { week: "Week 4", burnout: 45, threshold: 60 },
  { week: "Week 5", burnout: 50, threshold: 60 },
  { week: "Week 6", burnout: 42, threshold: 60 },
  { week: "Week 7", burnout: 38, threshold: 60 },
  { week: "Week 8", burnout: 35, threshold: 60 },
]

export function BurnoutTrendChart() {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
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
          <Area type="monotone" dataKey="burnout" stroke="#f59e0b" fill="#fef3c7" strokeWidth={2} name="Team Burnout" />
          <Area
            type="monotone"
            dataKey="threshold"
            stroke="#ef4444"
            fill="transparent"
            strokeWidth={2}
            strokeDasharray="5 5"
            name="Risk Threshold"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
