"use client"

import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from "recharts"
import { Card } from "@/components/ui/card"

interface SafetyScoreGaugeProps {
  score: number
}

export function SafetyScoreGauge({ score }: SafetyScoreGaugeProps) {
  const clamped = Math.max(0, Math.min(100, score))
  const data = [
    { name: "Score", value: clamped, fill: clamped >= 70 ? "#22C55E" : clamped >= 40 ? "#F59E0B" : "#EF4444" },
  ]

  return (
    <Card className="p-6 rounded-xl shadow-sm border border-border">
      <h2 className="text-lg font-semibold text-foreground">Overall Safety Score</h2>
      <div className="mt-6 h-80 flex items-center justify-center relative">
        <div className="w-full h-full">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart
              data={data}
              innerRadius="70%"
              outerRadius="100%"
              startAngle={180}
              endAngle={0}
            >
              <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
              <RadialBar dataKey="value" cornerRadius={20} />
            </RadialBarChart>
          </ResponsiveContainer>
        </div>
        <div className="absolute text-3xl font-bold" aria-hidden>
          {clamped}
        </div>
      </div>
    </Card>
  )
}

