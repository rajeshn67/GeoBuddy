import { Card } from "@/components/ui/card"

interface SafetyScoreCardProps {
  score: number
}

export function SafetyScoreCard({ score }: SafetyScoreCardProps) {
  const getSafetyLevel = (score: number) => {
    if (score >= 80) return { label: "Very Safe", color: "text-green-600", bgColor: "bg-green-50" }
    if (score >= 60) return { label: "Safe", color: "text-emerald-600", bgColor: "bg-emerald-50" }
    if (score >= 40) return { label: "Moderate", color: "text-yellow-600", bgColor: "bg-yellow-50" }
    if (score >= 20) return { label: "Unsafe", color: "text-orange-600", bgColor: "bg-orange-50" }
    return { label: "Very Unsafe", color: "text-red-600", bgColor: "bg-red-50" }
  }

  const safety = getSafetyLevel(score)

  return (
    <Card className={`p-6 rounded-xl shadow-sm border border-border ${safety.bgColor}`}>
      <div className="text-sm font-medium text-muted-foreground">Overall Safety Score</div>
      <div className="mt-4 flex items-end gap-3">
        <div className="text-5xl font-bold text-foreground">{score}</div>
        <div className="text-sm text-muted-foreground mb-2">/100</div>
      </div>
      <div className={`mt-3 inline-block px-3 py-1 rounded-full text-sm font-semibold ${safety.color}`}>
        {safety.label}
      </div>

      {/* Progress bar */}
      <div className="mt-4 w-full bg-border rounded-full h-2">
        <div
          className={`h-2 rounded-full transition-all ${
            score >= 70 ? "bg-green-600" : score >= 50 ? "bg-yellow-600" : score >= 30 ? "bg-orange-600" : "bg-red-600"
          }`}
          style={{ width: `${score}%` }}
        />
      </div>
    </Card>
  )
}
