"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"

interface NeighborhoodMapProps {
  neighborhoods: Array<{
    id: string
    name: string
    safetyScore: number
    crimeCount: number
    latitude: number
    longitude: number
  }>
  selectedNeighborhood: string | null
  onSelectNeighborhood: (id: string) => void
  onSelectDetail: (neighborhood: any) => void
  city: string
}

export function NeighborhoodMap({
  neighborhoods,
  selectedNeighborhood,
  onSelectNeighborhood,
  onSelectDetail,
  city,
}: NeighborhoodMapProps) {
  const [hoveredNeighborhood, setHoveredNeighborhood] = useState<string | null>(null)

  const getSafetyColor = (score: number) => {
    if (score >= 75) return "#22c55e"
    if (score >= 50) return "#eab308"
    if (score >= 25) return "#f97316"
    return "#ef4444"
  }

  const getRadius = (safety: number, crimes: number) => {
    // Larger when safer and with more incidents slightly larger too, but clamped
    const base = 22 + (safety / 100) * 16
    const crimeAdj = Math.min(10, crimes / 10)
    return Math.max(18, Math.min(40, base + crimeAdj))
  }

  return (
    <Card className="p-6 rounded-xl shadow-sm border border-border overflow-hidden">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground">Safety Map</h2>
        <p className="text-xs text-muted-foreground">Tap a bubble to view neighborhood details</p>
      </div>
      <div className="bg-muted rounded-lg overflow-hidden">
        <svg viewBox="0 0 600 420" className="w-full bg-slate-50 dark:bg-slate-900" style={{ minHeight: "420px" }}>
          <defs>
            <pattern id="grid" width="75" height="100" patternUnits="userSpaceOnUse">
              <path d="M 75 0 L 0 0 0 100" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
            </pattern>
            <linearGradient id="safetyGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ef4444" />
              <stop offset="25%" stopColor="#f97316" />
              <stop offset="50%" stopColor="#eab308" />
              <stop offset="100%" stopColor="#22c55e" />
            </linearGradient>
            <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000" floodOpacity="0.25" />
            </filter>
          </defs>
          <rect width="600" height="420" fill="url(#grid)" />

          {neighborhoods.map((neighborhood, index) => {
            const row = Math.floor(index / 3)
            const col = index % 3
            const x = col * 180 + 40
            const y = row * 120 + 60
            const radius = getRadius(neighborhood.safetyScore, (neighborhood as any).crimeCount ?? 0)
            const isSelected = selectedNeighborhood === neighborhood.id
            const isHovered = hoveredNeighborhood === neighborhood.id
            const color = getSafetyColor(neighborhood.safetyScore)

            return (
              <g key={neighborhood.id}>
                <circle
                  cx={x}
                  cy={y}
                  r={radius}
                  fill={color}
                  opacity={isHovered || isSelected ? 1 : 0.9}
                  className="cursor-pointer transition-all duration-200"
                  stroke="#ffffff"
                  strokeWidth={isSelected ? 3 : 2}
                  filter="url(#shadow)"
                  onClick={() => {
                    onSelectNeighborhood(neighborhood.id)
                    onSelectDetail(neighborhood)
                  }}
                  onMouseEnter={() => setHoveredNeighborhood(neighborhood.id)}
                  onMouseLeave={() => setHoveredNeighborhood(null)}
                  style={{
                    transform: isHovered ? "scale(1.08)" : "scale(1)",
                    transformOrigin: `${x}px ${y}px`,
                  }}
                />

                <title>{`${neighborhood.name} • Safety ${neighborhood.safetyScore} • Crimes ${(neighborhood as any).crimeCount ?? 0}`}</title>

                <text
                  x={x}
                  y={y + 4}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="font-bold text-sm text-white pointer-events-none select-none"
                  fontSize="16"
                >
                  {neighborhood.safetyScore}
                </text>

                <text
                  x={x}
                  y={y + 55}
                  textAnchor="middle"
                  dominantBaseline="start"
                  className="text-xs font-medium text-foreground pointer-events-none select-none"
                  fontSize="11"
                >
                  {neighborhood.name.split(" ").slice(0, 2).join(" ")}
                </text>

                {(isHovered || isSelected) && (
                  <g>
                    <rect
                      x={x - 70}
                      y={y - (radius + 85)}
                      width="140"
                      height="78"
                      rx="8"
                      fill="white"
                      stroke="#e2e8f0"
                      strokeWidth="1"
                      filter="url(#shadow)"
                    />
                    <text
                      x={x}
                      y={y - (radius + 68)}
                      textAnchor="middle"
                      className="font-semibold text-xs text-foreground"
                      fontSize="12"
                    >
                      {neighborhood.name}
                    </text>
                    <text x={x} y={y - (radius + 50)} textAnchor="middle" className="text-xs text-muted-foreground" fontSize="11">
                      Safety: {neighborhood.safetyScore} • Crimes: {(neighborhood as any).crimeCount ?? 0}
                    </text>
                    <text x={x} y={y - (radius + 34)} textAnchor="middle" className="text-[10px] text-muted-foreground" fontSize="10">
                      Lat: {neighborhood.latitude.toFixed(2)}
                    </text>
                    <text x={x} y={y - (radius + 20)} textAnchor="middle" className="text-[10px] text-muted-foreground" fontSize="10">
                      Lon: {neighborhood.longitude.toFixed(2)}
                    </text>
                  </g>
                )}
              </g>
            )
          })}
          {/* Legend */}
          <g transform="translate(20, 375)">
            <text x={0} y={-8} className="text-xs" fill="#64748b">Safety scale</text>
            <rect x={0} y={0} width={220} height={10} rx={5} fill="url(#safetyGradient)" />
            <text x={0} y={24} fontSize={10} fill="#64748b">0</text>
            <text x={50} y={24} fontSize={10} fill="#64748b">25</text>
            <text x={110} y={24} fontSize={10} fill="#64748b">50</text>
            <text x={170} y={24} fontSize={10} fill="#64748b">75</text>
            <text x={210} y={24} fontSize={10} fill="#64748b">100</text>
          </g>
        </svg>
      </div>

      <div className="mt-4 flex items-center gap-6 text-sm flex-wrap">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full" style={{ background: "linear-gradient(90deg,#ef4444,#f97316,#eab308,#22c55e)" }} />
          <span className="text-muted-foreground">0 → 100 safety</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-white border" />
          <span className="text-muted-foreground">Bubble size reflects safety and incidents</span>
        </div>
      </div>
    </Card>
  )
}

