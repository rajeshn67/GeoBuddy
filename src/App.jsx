"use client"

import { useState, useMemo } from "react"
import Header from "./components/Header"
import Controls from "./components/Controls"
import SafetyScoreCard from "./components/SafetyScoreCard"
import CrimeBreakdown from "./components/CrimeBreakdown"
import TrendChart from "./components/TrendChart"
import NeighborhoodsComparison from "./components/NeighborhoodsComparison"
import NeighborhoodMap from "./components/NeighborhoodMap"
import Footer from "./components/Footer"
import { getCityData, filterDataByParams } from "./lib/mockData"

export default function App() {
  const [selectedCity, setSelectedCity] = useState("Mumbai")
  const [dateRange, setDateRange] = useState({ start: "2024-01-01", end: "2024-12-31" })
  const [selectedCrimeTypes, setSelectedCrimeTypes] = useState([])
  const [searchTerm, setSearchTerm] = useState("")

  const cityData = useMemo(() => getCityData(selectedCity), [selectedCity])

  const filteredData = useMemo(
    () =>
      filterDataByParams(cityData, {
        dateRange,
        crimeTypes: selectedCrimeTypes,
        searchTerm,
      }),
    [cityData, dateRange, selectedCrimeTypes, searchTerm],
  )

  const overallSafetyScore = useMemo(() => {
    if (filteredData.neighborhoods.length === 0) return 0
    const avg =
      filteredData.neighborhoods.reduce((sum, n) => sum + n.safetyScore, 0) / filteredData.neighborhoods.length
    return Math.round(avg)
  }, [filteredData])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Header />

      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        <Controls
          selectedCity={selectedCity}
          onCityChange={setSelectedCity}
          dateRange={dateRange}
          onDateRangeChange={setDateRange}
          selectedCrimeTypes={selectedCrimeTypes}
          onCrimeTypesChange={setSelectedCrimeTypes}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          neighborhoods={cityData.neighborhoods}
        />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <SafetyScoreCard score={overallSafetyScore} />
          <CrimeBreakdown crimes={filteredData.crimeStats} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TrendChart data={filteredData.trends} />
          <NeighborhoodsComparison neighborhoods={filteredData.neighborhoods} />
        </div>

        <NeighborhoodMap neighborhoods={filteredData.neighborhoods} />

        <Footer lastUpdated={cityData.lastUpdated} />
      </main>
    </div>
  )
}
