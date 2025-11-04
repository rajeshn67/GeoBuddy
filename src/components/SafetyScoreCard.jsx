export default function SafetyScoreCard({ score }) {
  const getScoreColor = (score) => {
    if (score >= 80) return { bg: "from-emerald-500 to-green-600", text: "Excellent" }
    if (score >= 60) return { bg: "from-yellow-500 to-yellow-600", text: "Good" }
    if (score >= 40) return { bg: "from-orange-500 to-orange-600", text: "Fair" }
    return { bg: "from-red-500 to-red-600", text: "Poor" }
  }

  const { bg, text } = getScoreColor(score)

  return (
    <div className={`lg:col-span-1 rounded-2xl bg-gradient-to-br ${bg} p-8 text-white shadow-2xl`}>
      <p className="text-slate-100 text-sm font-medium mb-2">Overall Safety Score</p>
      <div className="text-5xl font-bold mb-4">{score}</div>
      <p className="text-slate-100 text-sm">{text} Safety</p>
      <div className="mt-6 w-full bg-white bg-opacity-30 rounded-full h-2">
        <div className="bg-white h-2 rounded-full transition-all duration-500" style={{ width: `${score}%` }} />
      </div>
    </div>
  )
}
