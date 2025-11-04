"use client"

import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Card } from "@/components/ui/card"

interface CrimeTypesRadarProps {
  data: Array<{
    name: string
    value: number
  }>
}

export function CrimeTypesRadar({ data }: CrimeTypesRadarProps) {
  return (
    <Card className="p-6 rounded-xl shadow-sm border border-border">
      <h2 className="text-lg font-semibold text-foreground">Crime Types Radar</h2>
      <div className="mt-6 h-80">
        {data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={data}>
              <PolarGrid stroke="#e5e7eb" />
              <PolarAngleAxis dataKey="name" tick={{ fill: "#6b7280", fontSize: 12 }} />
              <PolarRadiusAxis stroke="#6b7280" />
              <Tooltip />
              <Legend />
              <Radar name="Incidents" dataKey="value" stroke="#0EA5E9" fill="#0EA5E9" fillOpacity={0.4} />
            </RadarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground">No data available</div>
        )}
      </div>
    </Card>
  )
}
