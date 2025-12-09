"use client"

import { useState } from "react"
import { ReportsHeader } from "./reports-header"
import { ReportsTemplates } from "./reports-templates"
import { ReportsGenerated } from "./reports-generated"
import { ReportsSidebar } from "./reports-sidebar"

export function ReportsPageContent() {
  const [selectedType, setSelectedType] = useState<string>("all")

  return (
    <div className="space-y-5">
      <ReportsHeader />
      <ReportsTemplates selectedType={selectedType} onTypeChange={setSelectedType} />

      <div className="grid grid-cols-12 gap-5">
        <div className="col-span-8">
          <ReportsGenerated />
        </div>
        <div className="col-span-4">
          <ReportsSidebar />
        </div>
      </div>
    </div>
  )
}
