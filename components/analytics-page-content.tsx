"use client"

import { useState } from "react"
import { AnalyticsHeader } from "./analytics-header"
import { AnalyticsOverview } from "./analytics-overview"
import { AnalyticsCharts } from "./analytics-charts"
import { AnalyticsSidebar } from "./analytics-sidebar"

export function AnalyticsPageContent() {
  const [timeRange, setTimeRange] = useState<string>("month")

  return (
    <div className="space-y-5">
      <AnalyticsHeader timeRange={timeRange} onTimeRangeChange={setTimeRange} />
      <AnalyticsOverview />

      <div className="grid grid-cols-12 gap-5">
        <div className="col-span-8">
          <AnalyticsCharts timeRange={timeRange} />
        </div>
        <div className="col-span-4">
          <AnalyticsSidebar />
        </div>
      </div>
    </div>
  )
}
