"use client"

import { useState } from "react"
import { RevenueHeader } from "./revenue-header"
import { RevenueCharts } from "./revenue-charts"
import { RevenueBreakdown } from "./revenue-breakdown"
import { RevenueSidebar } from "./revenue-sidebar"

export function RevenuePageContent() {
  const [timeRange, setTimeRange] = useState<string>("month")

  return (
    <div className="space-y-5">
      <RevenueHeader timeRange={timeRange} onTimeRangeChange={setTimeRange} />

      <div className="grid grid-cols-12 gap-5">
        <div className="col-span-8 space-y-5">
          <RevenueCharts timeRange={timeRange} />
          <RevenueBreakdown />
        </div>
        <div className="col-span-4">
          <RevenueSidebar />
        </div>
      </div>
    </div>
  )
}
