"use client"

import { useState, useMemo } from "react"
import { Dashboard } from "@/components/dashboard"
import { mockNeighborhoodData, mockCrimeData } from "@/lib/mock-data"

export default function Home() {
  const [selectedCity, setSelectedCity] = useState("mumbai")
  const [dateRange, setDateRange] = useState({
    start: "2024-01-01",
    end: "2024-12-31",
  })
  const [selectedCrimeTypes, setSelectedCrimeTypes] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState("")

  const cities = [
    { value: "mumbai", label: "Mumbai" },
    { value: "delhi", label: "Delhi" },
    { value: "pune", label: "Pune" },
    { value: "bangalore", label: "Bangalore" },
    { value: "nashik", label: "Nashik" },
    { value: "nagpur", label: "Nagpur" },
    { value: "akola", label: "Akola" },
    { value: "amravati", label: "Amravati" },
  ]

  const filteredNeighborhoods = useMemo(() => {
    return (
      mockNeighborhoodData[selectedCity as keyof typeof mockNeighborhoodData]?.filter((n) =>
        n.name.toLowerCase().includes(searchQuery.toLowerCase()),
      ) || []
    )
  }, [selectedCity, searchQuery])

  const filteredCrimeData = useMemo(() => {
    return mockCrimeData.filter((d) => {
      const dateInRange = new Date(d.date) >= new Date(dateRange.start) && new Date(d.date) <= new Date(dateRange.end)
      const crimeTypeMatch = selectedCrimeTypes.length === 0 || selectedCrimeTypes.includes(d.type)
      return dateInRange && crimeTypeMatch
    })
  }, [dateRange, selectedCrimeTypes])

  return (
    <main className="min-h-screen bg-background">
      <Dashboard
        selectedCity={selectedCity}
        onCityChange={setSelectedCity}
        cities={cities}
        dateRange={dateRange}
        onDateRangeChange={setDateRange}
        neighborhoods={filteredNeighborhoods}
        crimeData={filteredCrimeData}
        selectedCrimeTypes={selectedCrimeTypes}
        onCrimeTypeChange={setSelectedCrimeTypes}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
    </main>
  )
}
