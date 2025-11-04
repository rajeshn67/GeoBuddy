"use client"

import { Card } from "@/components/ui/card"

interface NeighborhoodsListProps {
  title: string
  neighborhoods: Array<{
    id: string
    name: string
    safetyScore: number
    crimeCount: number
  }>
  type: "safe" | "risky"
  onSelect: (id: string) => void
  selected: string | null
}

export function NeighborhoodsList({ title, neighborhoods, type, onSelect, selected }: NeighborhoodsListProps) {
  return (
    <Card className="p-6 rounded-xl shadow-sm border border-border">
      <h2 className="text-lg font-semibold text-foreground mb-4">{title}</h2>
      <div className="space-y-3">
        {neighborhoods.map((neighborhood) => (
          <button
            key={neighborhood.id}
            onClick={() => onSelect(neighborhood.id)}
            className={`w-full p-4 rounded-lg text-left transition-all cursor-pointer ${
              selected === neighborhood.id
                ? "bg-primary/10 border border-primary"
                : "bg-muted hover:bg-border border border-transparent"
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-foreground">{neighborhood.name}</h3>
                <p className="text-sm text-muted-foreground">Incidents: {neighborhood.crimeCount}</p>
              </div>
              <div className="text-right">
                <div
                  className={`text-2xl font-bold ${
                    type === "safe"
                      ? neighborhood.safetyScore >= 75
                        ? "text-green-600"
                        : "text-emerald-600"
                      : neighborhood.crimeCount >= 20
                        ? "text-red-600"
                        : "text-orange-600"
                  }`}
                >
                  {type === "safe" ? neighborhood.safetyScore : neighborhood.crimeCount}
                </div>
                <p className="text-xs text-muted-foreground">{type === "safe" ? "Safety Score" : "Crime Count"}</p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </Card>
  )
}
