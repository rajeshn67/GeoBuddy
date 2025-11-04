"use client"

import { useState } from "react"

export default function NeighborhoodMap({ neighborhoods }) {
  const [hoveredNeighborhood, setHoveredNeighborhood] = useState(null)

  const getSafetyColor = (score) => {
    if (score >= 80) return "#22c55e"
    if (score >= 60) return "#eab308"
    if (score >= 40) return "#f97316"
    return "#ef4444"
  }

  return (
    <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-xl">
      <h3 className="text-xl font-bold text-white mb-6">Neighborhood Safety Map</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-96 overflow-y-auto">
        {neighborhoods.map((neighborhood) => (
          <div
            key={neighborhood.id}
            onMouseEnter={() => setHoveredNeighborhood(neighborhood.id)}
            onMouseLeave={() => setHoveredNeighborhood(null)}
            className="relative group cursor-pointer transition-transform hover:scale-105"
          >
            <div
              className="p-4 rounded-xl border-2 transition-all"
              style={{
                backgroundColor: getSafetyColor(neighborhood.safetyScore) + "15",
                borderColor: getSafetyColor(neighborhood.safetyScore),
              }}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-white">{neighborhood.name}</p>
                  <p className="text-sm text-slate-400">{neighborhood.area}</p>
                </div>
                <div
                  className="flex items-center justify-center w-12 h-12 rounded-lg font-bold text-white"
                  style={{ backgroundColor: getSafetyColor(neighborhood.safetyScore) }}
                >
                  {neighborhood.safetyScore}
                </div>
              </div>

              {hoveredNeighborhood === neighborhood.id && (
                <div className="mt-3 text-xs text-slate-300 space-y-1">
                  <p>Incidents: {neighborhood.incidents}</p>
                  <p>Population: {neighborhood.population.toLocaleString()}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="mt-6 flex gap-6 justify-center flex-wrap">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-emerald-500"></div>
          <span className="text-xs text-slate-300">Safe (80+)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-yellow-500"></div>
          <span className="text-xs text-slate-300">Good (60-79)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-orange-500"></div>
          <span className="text-xs text-slate-300">Fair (40-59)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-red-500"></div>
          <span className="text-xs text-slate-300">Unsafe (&lt;40)</span>
        </div>
      </div>
    </div>
  )
}
