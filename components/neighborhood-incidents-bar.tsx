"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Card } from "@/components/ui/card"

interface NeighborhoodIncidentsBarProps {
  data: Array<{
    name: string
    crimeCount: number
  }>
}

export function NeighborhoodIncidentsBar({ data }: NeighborhoodIncidentsBarProps) {
  const chartData = data.map((n) => ({ name: n.name, incidents: n.crimeCount }))

  return (
    <Card className="p-6 rounded-xl shadow-sm border border-border">
      <h2 className="text-lg font-semibold text-foreground">Incidents by Neighborhood</h2>
      <div className="mt-6 h-80">
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" stroke="#6b7280" tick={{ fontSize: 12 }} interval={0} angle={-15} textAnchor="end" height={60} />
              <YAxis stroke="#6b7280" />
              <Tooltip cursor={{ fill: "#f9fafb" }} />
              <Legend />
              <Bar dataKey="incidents" fill="#6366F1" name="Incidents" />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground">No data available</div>
        )}
      </div>
    </Card>
  )
}
