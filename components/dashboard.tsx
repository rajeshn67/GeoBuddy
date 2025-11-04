"use client"

import { useState, useMemo } from "react"
import { Header } from "./header"
import { Controls } from "./controls"
import { SafetyScoreCard } from "./safety-score-card"
import { CrimeBreakdown } from "./crime-breakdown"
import { TrendChart } from "./trend-chart"
import { NeighborhoodsList } from "./neighborhoods-list"
import { NeighborhoodMap } from "./neighborhood-map"
import { ExportButtons } from "./export-buttons"
import { LastUpdated } from "./last-updated"
import { Card } from "@/components/ui/card"
import { crimeTitles } from "@/lib/mock-data"
import { EmergencyServices } from "./emergency-services"
import { SOSButton } from "./sos-button"
import { emergencyServices } from "@/lib/mock-data"
import { NeighborhoodDetailModal } from "./neighborhood-detail-modal"
import { NeighborhoodIncidentsBar } from "./neighborhood-incidents-bar"
import { CrimeTypesRadar } from "./crime-types-radar"
import { CumulativeIncidentsArea } from "./cumulative-incidents-area"
import { SafetyScoreGauge } from "./safety-score-gauge"

interface DashboardProps {
  selectedCity: string
  onCityChange: (city: string) => void
  cities: Array<{ value: string; label: string }>
  dateRange: { start: string; end: string }
  onDateRangeChange: (range: { start: string; end: string }) => void
  neighborhoods: Array<{
    id: string
    name: string
    safetyScore: number
    crimeCount: number
    latitude: number
    longitude: number
  }>
  crimeData: Array<{
    id: string
    neighborhood: string
    type: string
    date: string
    count: number
  }>
  selectedCrimeTypes: string[]
  onCrimeTypeChange: (types: string[]) => void
  searchQuery: string
  onSearchChange: (query: string) => void
}

export function Dashboard({
  selectedCity,
  onCityChange,
  cities,
  dateRange,
  onDateRangeChange,
  neighborhoods,
  crimeData,
  selectedCrimeTypes,
  onCrimeTypeChange,
  searchQuery,
  onSearchChange,
}: DashboardProps) {
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<string | null>(null)
  const [selectedDetail, setSelectedDetail] = useState<(typeof neighborhoods)[0] | null>(null)

  // Calculate metrics
  const overallSafetyScore = useMemo(() => {
    if (neighborhoods.length === 0) return 0
    const sum = neighborhoods.reduce((acc, n) => acc + n.safetyScore, 0)
    return Math.round(sum / neighborhoods.length)
  }, [neighborhoods])

  const safestNeighborhoods = useMemo(
    () => [...neighborhoods].sort((a, b) => b.safetyScore - a.safetyScore).slice(0, 5),
    [neighborhoods],
  )

  const riskyNeighborhoods = useMemo(
    () => [...neighborhoods].sort((a, b) => b.crimeCount - a.crimeCount).slice(0, 5),
    [neighborhoods],
  )

  const crimeTypeBreakdown = useMemo(() => {
    const breakdown: Record<string, number> = {}
    crimeData.forEach((crime) => {
      breakdown[crime.type] = (breakdown[crime.type] || 0) + crime.count
    })
    return Object.entries(breakdown).map(([type, count]) => ({
      name: crimeTitles[type as keyof typeof crimeTitles] || type,
      value: count,
      type,
    }))
  }, [crimeData])

  const monthlyTrends = useMemo(() => {
    const trends: Record<string, { month: string; safetyScore: number; incidents: number }> = {}
    crimeData.forEach((crime) => {
      const date = new Date(crime.date)
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`
      if (!trends[monthKey]) {
        trends[monthKey] = { month: monthKey, safetyScore: 0, incidents: 0 }
      }
      trends[monthKey].incidents += crime.count
    })

    const sortedTrends = Object.values(trends)
      .sort((a, b) => a.month.localeCompare(b.month))
      .map((trend) => ({
        ...trend,
        safetyScore: Math.max(0, 100 - trend.incidents * 2),
      }))

    return sortedTrends
  }, [crimeData])

  const allCrimeTypes = useMemo(() => {
    return Array.from(new Set(crimeData.map((d) => d.type)))
  }, [crimeData])

  const selectedCityData = cities.find((c) => c.value === selectedCity)?.value as keyof typeof emergencyServices
  const cityEmergencyServices = emergencyServices[selectedCityData] || []

  return (
    <div className="w-full bg-background relative">
      <Header />

      <SOSButton />

      <div className="px-4 sm:px-6 lg:px-8 py-8">
        {/* Controls Section */}
        <Controls
          selectedCity={selectedCity}
          onCityChange={onCityChange}
          cities={cities}
          dateRange={dateRange}
          onDateRangeChange={onDateRangeChange}
          selectedCrimeTypes={selectedCrimeTypes}
          onCrimeTypeChange={onCrimeTypeChange}
          allCrimeTypes={allCrimeTypes}
          searchQuery={searchQuery}
          onSearchChange={onSearchChange}
        />

        {/* Main Metrics Row */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          <SafetyScoreCard score={overallSafetyScore} />
          <Card className="p-6 rounded-xl shadow-sm border border-border">
            <div className="text-sm font-medium text-muted-foreground">Total Neighborhoods</div>
            <div className="mt-2 text-3xl font-bold text-foreground">{neighborhoods.length}</div>
          </Card>
          <Card className="p-6 rounded-xl shadow-sm border border-border">
            <div className="text-sm font-medium text-muted-foreground">Total Incidents</div>
            <div className="mt-2 text-3xl font-bold text-destructive">
              {crimeData.reduce((sum, d) => sum + d.count, 0)}
            </div>
          </Card>
          <Card className="p-6 rounded-xl shadow-sm border border-border">
            <div className="text-sm font-medium text-muted-foreground">Crime Types Tracked</div>
            <div className="mt-2 text-3xl font-bold text-primary">{allCrimeTypes.length}</div>
          </Card>
        </div>

        {/* Emergency Services Row */}
        <div className="mt-8">
          <EmergencyServices services={cityEmergencyServices} />
        </div>

        {/* Charts Row */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <CrimeBreakdown data={crimeTypeBreakdown} />
          <TrendChart data={monthlyTrends} />
        </div>

        {/* Additional Charts Row 1 */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <NeighborhoodIncidentsBar data={neighborhoods} />
          <CrimeTypesRadar data={crimeTypeBreakdown} />
        </div>

        {/* Additional Charts Row 2 */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <CumulativeIncidentsArea data={monthlyTrends} />
          <SafetyScoreGauge score={overallSafetyScore} />
        </div>

        {/* Neighborhoods Row */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <NeighborhoodsList
            title="Top 5 Safest Neighborhoods"
            neighborhoods={safestNeighborhoods}
            type="safe"
            onSelect={setSelectedNeighborhood}
            selected={selectedNeighborhood}
          />
          <NeighborhoodsList
            title="Top 5 Riskiest Neighborhoods"
            neighborhoods={riskyNeighborhoods}
            type="risky"
            onSelect={setSelectedNeighborhood}
            selected={selectedNeighborhood}
          />
        </div>

        {/* Map Section */}
        <div className="mt-8">
          <NeighborhoodMap
            neighborhoods={neighborhoods}
            selectedNeighborhood={selectedNeighborhood}
            onSelectNeighborhood={setSelectedNeighborhood}
            onSelectDetail={setSelectedDetail}
            city={selectedCity}
          />
        </div>

        {/* Export Section */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <ExportButtons neighborhoods={neighborhoods} crimeData={crimeData} />
          <LastUpdated />
        </div>
      </div>

      {/* Neighborhood Detail Modal */}
      <NeighborhoodDetailModal
        neighborhood={selectedDetail}
        city={selectedCity}
        onClose={() => setSelectedDetail(null)}
      />
    </div>
  )
}
