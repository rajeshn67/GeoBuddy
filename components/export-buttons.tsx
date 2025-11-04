"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface ExportButtonsProps {
  neighborhoods: Array<{
    id: string
    name: string
    safetyScore: number
    crimeCount: number
  }>
  crimeData: Array<{
    id: string
    neighborhood: string
    type: string
    date: string
    count: number
  }>
}

export function ExportButtons({ neighborhoods, crimeData }: ExportButtonsProps) {
  const exportToCSV = () => {
    const headers = ["Neighborhood", "Safety Score", "Crime Count"]
    const rows = neighborhoods.map((n) => [n.name, n.safetyScore, n.crimeCount])

    const csv = [headers, ...rows].map((row) => row.join(",")).join("\n")
    const blob = new Blob([csv], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `safety-report-${new Date().toISOString().split("T")[0]}.csv`
    a.click()
  }

  const exportToPDF = async () => {
    try {
      const html2pdf = (await import("html2pdf.js")).default

      const element = document.createElement("div")
      element.style.padding = "20px"
      element.style.fontFamily = "Arial, sans-serif"
      element.style.backgroundColor = "#ffffff"
      element.style.color = "#262626"

      element.innerHTML = `
        <h1 style="font-size: 24px; margin-bottom: 10px;">Neighborhood Safety Report</h1>
        <p style="font-size: 12px; color: #666;">Generated: ${new Date().toLocaleString()}</p>
        <h2 style="font-size: 18px; margin-top: 20px; margin-bottom: 10px;">Overall Statistics</h2>
        <p style="font-size: 12px;">Total Neighborhoods: ${neighborhoods.length}</p>
        <p style="font-size: 12px;">Total Incidents: ${crimeData.reduce((sum, d) => sum + d.count, 0)}</p>
        
        <h2 style="font-size: 18px; margin-top: 20px; margin-bottom: 10px;">Neighborhood Data</h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 12px;">
          <thead>
            <tr style="background-color: #f0f0f0;">
              <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">Neighborhood</th>
              <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">Safety Score</th>
              <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">Crime Count</th>
            </tr>
          </thead>
          <tbody>
            ${neighborhoods
              .map(
                (n) =>
                  `<tr>
                    <td style="border: 1px solid #ddd; padding: 8px;">${n.name}</td>
                    <td style="border: 1px solid #ddd; padding: 8px;">${n.safetyScore}</td>
                    <td style="border: 1px solid #ddd; padding: 8px;">${n.crimeCount}</td>
                  </tr>`,
              )
              .join("")}
          </tbody>
        </table>
      `

      const opt = {
        margin: 10,
        filename: `safety-report-${new Date().toISOString().split("T")[0]}.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { orientation: "portrait", unit: "mm", format: "a4" },
      }

      html2pdf().set(opt).from(element).save()
    } catch (error) {
      console.error("PDF export failed:", error)
      alert("PDF export not available. Please try CSV export.")
    }
  }

  return (
    <Card className="p-4 rounded-xl shadow-sm border border-border flex gap-3">
      <Button onClick={exportToCSV} className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg">
        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
        </svg>
        Download CSV
      </Button>
      <Button onClick={exportToPDF} variant="outline" className="rounded-lg bg-transparent">
        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
          />
        </svg>
        Download PDF
      </Button>
    </Card>
  )
}
