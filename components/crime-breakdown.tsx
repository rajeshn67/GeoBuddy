"use client"

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts"
import { Card } from "@/components/ui/card"

interface CrimeBreakdownProps {
  data: Array<{
    name: string
    value: number
    type: string
  }>
}

export function CrimeBreakdown({ data }: CrimeBreakdownProps) {
  const colors = [
    "#FF6B6B", // Red - Assault/Violent crimes
    "#4ECDC4", // Turquoise - Theft
    "#FFE66D", // Yellow - Robbery
    "#95E1D3", // Mint - Vandalism
    "#C7CEEA", // Lavender - Fraud
    "#FF85A2", // Pink - Burglary
    "#A8D8EA", // Light Blue - Additional
    "#FFA07A", // Salmon - Additional
  ]

  return (
    <Card className="p-6 rounded-xl shadow-sm border border-border">
      <h2 className="text-lg font-semibold text-foreground">Crime Type Breakdown</h2>
      <div className="mt-6 h-80">
        {data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value} incidents`} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground">No data available</div>
        )}
      </div>
    </Card>
  )
}
