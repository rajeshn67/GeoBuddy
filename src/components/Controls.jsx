"use client"

import { useState } from "react"

const CRIME_TYPES = ["Theft", "Assault", "Burglary", "Robbery", "Fraud", "Vandalism"]
const CITIES = ["Mumbai", "Delhi", "Pune", "Bangalore"]

export default function Controls({
  selectedCity,
  onCityChange,
  dateRange,
  onDateRangeChange,
  selectedCrimeTypes,
  onCrimeTypesChange,
  searchTerm,
  onSearchChange,
  neighborhoods,
}) {
  const [showCrimeFilter, setShowCrimeFilter] = useState(false)

  const toggleCrimeType = (crime) => {
    onCrimeTypesChange(
      selectedCrimeTypes.includes(crime)
        ? selectedCrimeTypes.filter((c) => c !== crime)
        : [...selectedCrimeTypes, crime],
    )
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* City Selection */}
        <div>
          <label className="block text-sm font-semibold text-slate-300 mb-2">City</label>
          <select
            value={selectedCity}
            onChange={(e) => onCityChange(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
          >
            {CITIES.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        {/* Start Date */}
        <div>
          <label className="block text-sm font-semibold text-slate-300 mb-2">Start Date</label>
          <input
            type="date"
            value={dateRange.start}
            onChange={(e) => onDateRangeChange({ ...dateRange, start: e.target.value })}
            className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
          />
        </div>

        {/* End Date */}
        <div>
          <label className="block text-sm font-semibold text-slate-300 mb-2">End Date</label>
          <input
            type="date"
            value={dateRange.end}
            onChange={(e) => onDateRangeChange({ ...dateRange, end: e.target.value })}
            className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
          />
        </div>

        {/* Neighborhood Search */}
        <div>
          <label className="block text-sm font-semibold text-slate-300 mb-2">Search Neighborhood</label>
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
          />
        </div>
      </div>

      {/* Crime Type Filter */}
      <div>
        <button
          onClick={() => setShowCrimeFilter(!showCrimeFilter)}
          className="text-sm font-semibold text-slate-300 hover:text-white transition flex items-center gap-2 mb-2"
        >
          <span>Crime Type Filter</span>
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
          <div className="flex flex-wrap gap-3 p-4 bg-slate-800 rounded-lg border border-slate-700">
            {CRIME_TYPES.map((crime) => (
              <button
                key={crime}
                onClick={() => toggleCrimeType(crime)}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  selectedCrimeTypes.includes(crime)
                    ? "bg-emerald-500 text-white"
                    : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                }`}
              >
                {crime}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
