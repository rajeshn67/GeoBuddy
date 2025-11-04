"use client"

import { Card } from "@/components/ui/card"
import { useEffect, useState } from "react"

export function LastUpdated() {
  const [formatted, setFormatted] = useState<string>("")

  useEffect(() => {
    const now = new Date()
    setFormatted(
      now.toLocaleString("en-US", {
        year: "numeric",
        month: "short",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }),
    )
  }, [])

  return (
    <Card className="px-4 py-3 rounded-lg shadow-sm border border-border bg-muted/30">
      <p className="text-sm text-muted-foreground">
        <span className="font-semibold">Last Updated:</span>{" "}
        <span suppressHydrationWarning>{formatted || ""}</span>
      </p>
    </Card>
  )
}
