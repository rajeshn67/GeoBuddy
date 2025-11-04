"use client"

export default function Footer({ lastUpdated }) {
  const handleDownloadCSV = () => {
    const data = "City,Neighborhood,Safety Score,Incidents\nMumbai,Sample,75,15"
    const blob = new Blob([data], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "safety-report.csv"
    a.click()
  }

  const handleDownloadPDF = () => {
    alert("PDF download would be implemented with a library like jsPDF")
  }

  return (
    <footer className="border-t border-slate-700 py-8 mt-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-slate-400">Last Updated: {new Date(lastUpdated).toLocaleString()}</div>

          <div className="flex gap-4">
            <button
              onClick={handleDownloadCSV}
              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium transition flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                />
              </svg>
              Download CSV
            </button>
            <button
              onClick={handleDownloadPDF}
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                />
              </svg>
              Download PDF
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
