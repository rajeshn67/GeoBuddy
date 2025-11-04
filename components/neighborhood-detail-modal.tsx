"use client"
import { Card } from "@/components/ui/card"
import { X } from "lucide-react"
import { neighborhoodImages } from "@/lib/mock-data"

interface NeighborhoodDetailModalProps {
  neighborhood: {
    id: string
    name: string
    safetyScore: number
    crimeCount: number
    latitude: number
    longitude: number
  } | null
  city: string
  onClose: () => void
}

export function NeighborhoodDetailModal({ neighborhood, city, onClose }: NeighborhoodDetailModalProps) {
  if (!neighborhood) return null

  const cityKey = city as keyof typeof neighborhoodImages
  const imageUrl =
    neighborhoodImages[cityKey]?.[neighborhood.name] ||
    "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop"

  const getSafetyLevel = (score: number) => {
    if (score >= 75) return { level: "Very Safe", color: "bg-green-500" }
    if (score >= 50) return { level: "Moderate", color: "bg-yellow-500" }
    if (score >= 25) return { level: "Unsafe", color: "bg-orange-500" }
    return { level: "Very Unsafe", color: "bg-red-500" }
  }

  const safety = getSafetyLevel(neighborhood.safetyScore)

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl rounded-xl shadow-xl overflow-hidden max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative w-full h-72 overflow-hidden bg-gray-200">
          <img
            src={imageUrl || "/placeholder.svg"}
            alt={neighborhood.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              // currentTarget is typed as EventTarget; cast to HTMLImageElement to access `src` safely
              const img = e.currentTarget as HTMLImageElement
              img.src = "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop"
            }}
          />
          <div
            className={`absolute top-4 right-4 px-3 py-1 rounded-full text-white font-semibold text-sm ${safety.color}`}
          >
            {safety.level}
          </div>
        </div>

        <div className="p-6">
          <h2 className="text-3xl font-bold text-foreground mb-2">{neighborhood.name}</h2>
          <p className="text-muted-foreground mb-6">Located in {city}</p>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Safety Score</p>
              <p className="text-2xl font-bold text-blue-600">{neighborhood.safetyScore}/100</p>
            </div>
            <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Crimes Reported</p>
              <p className="text-2xl font-bold text-red-600">{neighborhood.crimeCount}</p>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Latitude</p>
              <p className="text-lg font-semibold text-green-700">{neighborhood.latitude.toFixed(4)}</p>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Longitude</p>
              <p className="text-lg font-semibold text-purple-700">{neighborhood.longitude.toFixed(4)}</p>
            </div>
          </div>

          <div className="bg-muted p-4 rounded-lg mb-6">
            <h3 className="font-semibold text-foreground mb-2">About this Neighborhood</h3>
            <p className="text-sm text-muted-foreground">
              {neighborhood.name} is a neighborhood in {city} with a safety score of {neighborhood.safetyScore}/100.
              {neighborhood.safetyScore >= 75
                ? " This is a very safe area with low crime rates."
                : neighborhood.safetyScore >= 50
                  ? " Exercise moderate caution in this area."
                  : " Exercise high caution as this area has higher crime rates."}
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition-colors"
          >
            Close
          </button>
        </div>
      </Card>
    </div>
  )
}
