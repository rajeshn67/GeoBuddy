"use client"

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Card } from "@/components/ui/card"

interface CumulativeIncidentsAreaProps {
  data: Array<{
    month: string
    incidents: number
  }>
}

export function CumulativeIncidentsArea({ data }: CumulativeIncidentsAreaProps) {
  const valid = (Array.isArray(data) ? data : [])
    .filter((d): d is { month: string; incidents: number } => !!d && typeof d.month === "string" && typeof d.incidents === "number")

  const sorted = [...valid].sort((a, b) => (a?.month || "").localeCompare(b?.month || ""))

  const chartData = sorted.reduce<{ month: string; cumulative: number }[]>((acc, curr, idx) => {
    const prev = idx > 0 ? acc[idx - 1].cumulative : 0
    acc.push({ month: curr.month, cumulative: prev + curr.incidents })
    return acc
  }, [])

  return (
    <Card className="p-6 rounded-xl shadow-sm border border-border">
      <h2 className="text-lg font-semibold text-foreground">Cumulative Incidents Over Time</h2>
      <div className="mt-6 h-80">
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="cumulative" stroke="#22C55E" fill="#22C55E" fillOpacity={0.25} name="Cumulative" />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground">No data available</div>
        )}
      </div>
    </Card>
  )
}
