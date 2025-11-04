"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Card } from "@/components/ui/card"

interface TrendChartProps {
  data: Array<{
    month: string
    safetyScore: number
    incidents: number
  }>
}

export function TrendChart({ data }: TrendChartProps) {
  return (
    <Card className="p-6 rounded-xl shadow-sm border border-border">
      <h2 className="text-lg font-semibold text-foreground">Safety Trend Over Time</h2>
      <div className="mt-6 h-80">
        {data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="safetyScore"
                stroke="#4ade80"
                strokeWidth={2}
                dot={{ fill: "#4ade80" }}
                activeDot={{ r: 6 }}
                name="Safety Score"
              />
              <Line
                type="monotone"
                dataKey="incidents"
                stroke="#ef4444"
                strokeWidth={2}
                dot={{ fill: "#ef4444" }}
                activeDot={{ r: 6 }}
                name="Incidents"
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground">No data available</div>
        )}
      </div>
    </Card>
  )
}
