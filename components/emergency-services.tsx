"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"

interface EmergencyService {
  id: string
  name: string
  type: "police" | "ambulance" | "fire"
  latitude: number
  longitude: number
  phone: string
  address: string
  responseTime: string
  coverage: string[]
}

interface EmergencyServicesProps {
  services: EmergencyService[]
}

export function EmergencyServices({ services }: EmergencyServicesProps) {
  const [expandedService, setExpandedService] = useState<string | null>(null)

  const getServiceIcon = (type: string) => {
    switch (type) {
      case "police":
        return "🚔"
      case "ambulance":
        return "🚑"
      case "fire":
        return "🚒"
      default:
        return "📍"
    }
  }

  const getServiceColor = (type: string) => {
    switch (type) {
      case "police":
        return "bg-blue-50 border-blue-200"
      case "ambulance":
        return "bg-red-50 border-red-200"
      case "fire":
        return "bg-orange-50 border-orange-200"
      default:
        return "bg-gray-50"
    }
  }

  const getServiceBadgeColor = (type: string) => {
    switch (type) {
      case "police":
        return "bg-blue-100 text-blue-800"
      case "ambulance":
        return "bg-red-100 text-red-800"
      case "fire":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <Card className="p-6 rounded-xl shadow-sm border border-border">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-2xl">🚨</span>
        <h2 className="text-lg font-semibold text-foreground">Emergency Services</h2>
      </div>

      {services.length === 0 ? (
        <p className="text-sm text-muted-foreground">No emergency services available for this city.</p>
      ) : (
        <div className="space-y-3">
          {services.map((service) => (
            <div
              key={service.id}
              className={`p-4 rounded-lg border cursor-pointer transition-all ${getServiceColor(
                service.type,
              )} hover:shadow-md`}
              onClick={() => setExpandedService(expandedService === service.id ? null : service.id)}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3 flex-1">
                  <div className="text-2xl">{getServiceIcon(service.type)}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-foreground text-sm">{service.name}</h3>
                      <span
                        className={`text-xs px-2 py-1 rounded-full font-medium ${getServiceBadgeColor(service.type)}`}
                      >
                        {service.type.charAt(0).toUpperCase() + service.type.slice(1)}
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground">{service.address}</div>
                  </div>
                </div>
                <button
                  className="ml-2 text-2xl font-bold text-muted-foreground hover:text-foreground transition-colors"
                  onClick={(e) => {
                    e.stopPropagation()
                    const phoneMatch = service.phone.match(/\d+/)
                    const phoneNumber = phoneMatch ? phoneMatch[0] : service.phone
                    window.location.href = `tel:${phoneNumber}`
                  }}
                  title="Call emergency service"
                >
                  ☎️
                </button>
              </div>

              {/* Expanded details */}
              {expandedService === service.id && (
                <div className="mt-3 pt-3 border-t border-current border-opacity-20 space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-lg">📞</span>
                    <div>
                      <p className="text-muted-foreground text-xs">Emergency:</p>
                      <p className="font-mono font-semibold text-foreground">{service.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-lg">⏱️</span>
                    <div>
                      <p className="text-muted-foreground text-xs">Response Time:</p>
                      <p className="font-semibold text-foreground">{service.responseTime}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <span className="text-lg">📍</span>
                    <div>
                      <p className="text-muted-foreground text-xs">Coverage Areas:</p>
                      <p className="font-semibold text-foreground">{service.coverage.join(", ")}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </Card>
  )
}
