import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

export default function TrendChart({ data }) {
  return (
    <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-xl">
      <h3 className="text-xl font-bold text-white mb-6">Safety Trend (Monthly)</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
            <XAxis dataKey="month" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip
              contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569", borderRadius: "8px" }}
              labelStyle={{ color: "#f1f5f9" }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="safetyScore"
              stroke="#22c55e"
              strokeWidth={2}
              dot={{ fill: "#22c55e", r: 5 }}
              activeDot={{ r: 7 }}
              name="Safety Score"
            />
            <Line
              type="monotone"
              dataKey="incidents"
              stroke="#ef4444"
              strokeWidth={2}
              dot={{ fill: "#ef4444", r: 5 }}
              activeDot={{ r: 7 }}
              name="Incidents"
              yAxisId="right"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
