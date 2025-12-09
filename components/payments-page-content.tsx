"use client"

import { useState } from "react"
import { PaymentsHeader } from "./payments-header"
import { PaymentsOverview } from "./payments-overview"
import { PaymentsTable } from "./payments-table"
import { PaymentsSidebar } from "./payments-sidebar"

export function PaymentsPageContent() {
  const [filter, setFilter] = useState<string>("all")

  return (
    <div className="space-y-5">
      <PaymentsHeader />
      <PaymentsOverview />

      <div className="grid grid-cols-12 gap-5">
        <div className="col-span-8">
          <PaymentsTable filter={filter} onFilterChange={setFilter} />
        </div>
        <div className="col-span-4">
          <PaymentsSidebar />
        </div>
      </div>
    </div>
  )
}
