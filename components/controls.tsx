"use client"

import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"

interface ControlsProps {
  selectedCity: string
  onCityChange: (city: string) => void
  cities: Array<{ value: string; label: string }>
  dateRange: { start: string; end: string }
  onDateRangeChange: (range: { start: string; end: string }) => void
  selectedCrimeTypes: string[]
  onCrimeTypeChange: (types: string[]) => void
  allCrimeTypes: string[]
  searchQuery: string
  onSearchChange: (query: string) => void
}

export function Controls({
  selectedCity,
  onCityChange,
  cities,
  dateRange,
  onDateRangeChange,
  selectedCrimeTypes,
  onCrimeTypeChange,
  allCrimeTypes,
  searchQuery,
  onSearchChange,
}: ControlsProps) {
  const [showCrimeFilter, setShowCrimeFilter] = useState(false)

  const crimeTypeLabels: Record<string, string> = {
    theft: "Theft",
    assault: "Assault",
    burglary: "Burglary",
    robbery: "Robbery",
    fraud: "Fraud",
    vandalism: "Vandalism",
  }

  const toggleCrimeType = (type: string) => {
    if (selectedCrimeTypes.includes(type)) {
      onCrimeTypeChange(selectedCrimeTypes.filter((t) => t !== type))
    } else {
      onCrimeTypeChange([...selectedCrimeTypes, type])
    }
  }

  return (
    <Card className="p-6 rounded-xl shadow-sm border border-border">
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* City Selection */}
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase">City</label>
            <Select value={selectedCity} onValueChange={onCityChange}>
              <SelectTrigger className="mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {cities.map((city) => (
                  <SelectItem key={city.value} value={city.value}>
                    {city.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Date Range Start */}
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase">From Date</label>
            <Input
              type="date"
              value={dateRange.start}
              onChange={(e) => onDateRangeChange({ ...dateRange, start: e.target.value })}
              className="mt-2"
            />
          </div>

          {/* Date Range End */}
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase">To Date</label>
            <Input
              type="date"
              value={dateRange.end}
              onChange={(e) => onDateRangeChange({ ...dateRange, end: e.target.value })}
              className="mt-2"
            />
          </div>

          {/* Search Neighborhood */}
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase">Search</label>
            <Input
              placeholder="Search neighborhoods..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="mt-2"
            />
          </div>
        </div>

        {/* Crime Type Filter */}
        <div className="border-t border-border pt-4">
          <button
            onClick={() => setShowCrimeFilter(!showCrimeFilter)}
            className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
          >
            <span>Crime Types</span>
            <svg
              className={`w-4 h-4 transition-transform ${showCrimeFilter ? "rotate-180" : ""}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </button>

          {showCrimeFilter && (
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {allCrimeTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => toggleCrimeType(type)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedCrimeTypes.includes(type)
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-border"
                  }`}
                >
                  {crimeTypeLabels[type] || type}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </Card>
  )
}
