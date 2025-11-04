import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

export default function NeighborhoodsComparison({ neighborhoods }) {
  const safest = [...neighborhoods].sort((a, b) => b.safetyScore - a.safetyScore).slice(0, 5)
  const riskiest = [...neighborhoods].sort((a, b) => a.safetyScore - b.safetyScore).slice(0, 5)

  return (
    <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-xl">
      <h3 className="text-xl font-bold text-white mb-6">Top 5 Safest vs Riskiest</h3>
      <div className="grid grid-cols-2 gap-4 h-80">
        {/* Safest */}
        <div>
          <p className="text-sm font-semibold text-emerald-400 mb-3">Safest Neighborhoods</p>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={safest}>
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis dataKey="name" stroke="#94a3b8" angle={-45} textAnchor="end" height={80} tick={{ fontSize: 12 }} />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569", borderRadius: "8px" }}
                labelStyle={{ color: "#f1f5f9" }}
              />
              <Bar dataKey="safetyScore" fill="#22c55e" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Riskiest */}
        <div>
          <p className="text-sm font-semibold text-red-400 mb-3">Riskiest Neighborhoods</p>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={riskiest}>
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis dataKey="name" stroke="#94a3b8" angle={-45} textAnchor="end" height={80} tick={{ fontSize: 12 }} />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569", borderRadius: "8px" }}
                labelStyle={{ color: "#f1f5f9" }}
              />
              <Bar dataKey="safetyScore" fill="#ef4444" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
