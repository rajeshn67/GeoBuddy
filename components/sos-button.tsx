"use client"

import { useState } from "react"

export function SOSButton() {
  const [isActive, setIsActive] = useState(false)
  const [countdownSeconds, setCountdownSeconds] = useState(0)

  const handleSOSClick = () => {
    setIsActive(true)
    setCountdownSeconds(3)

    // Countdown timer
    const interval = setInterval(() => {
      setCountdownSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          handleEmergencyCall()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    // Auto-deactivate after 5 seconds
    setTimeout(() => {
      setIsActive(false)
    }, 5000)
  }

  const handleEmergencyCall = () => {
    window.location.href = "tel:100"
  }

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <button
        onClick={handleSOSClick}
        className={`relative w-16 h-16 rounded-full font-bold text-white text-lg transition-all transform ${
          isActive ? "bg-red-700 scale-110 shadow-2xl" : "bg-red-600 hover:bg-red-700 shadow-lg hover:shadow-xl"
        }`}
      >
        <div className="flex items-center justify-center h-full gap-1">
          {isActive && countdownSeconds > 0 ? (
            <span className="text-xl font-bold">{countdownSeconds}</span>
          ) : (
            <>
              <span className="text-2xl">⚠️</span>
              <span className="text-sm">SOS</span>
            </>
          )}
        </div>

        {/* Pulse animation when active */}
        {isActive && (
          <>
            <div className="absolute inset-0 rounded-full bg-red-600 animate-pulse opacity-20" />
            <div
              className="absolute inset-0 rounded-full border-2 border-red-400 animate-ping"
              style={{ animationDuration: "1s" }}
            />
          </>
        )}
      </button>

      {/* Status text */}
      {isActive && countdownSeconds > 0 && (
        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap">
          Calling Emergency...
        </div>
      )}
    </div>
  )
}
