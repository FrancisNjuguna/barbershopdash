"use client"

import { useState } from "react"
import { SupportHeader } from "./support-header"
import { SupportTickets } from "./support-tickets"
import { SupportResources } from "./support-resources"

export function SupportPageContent() {
  const [activeTab, setActiveTab] = useState<"tickets" | "faq" | "contact">("tickets")

  return (
    <div className="space-y-5">
      <SupportHeader activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="grid grid-cols-12 gap-5">
        <div className="col-span-8">
          <SupportTickets />
        </div>
        <div className="col-span-4">
          <SupportResources />
        </div>
      </div>
    </div>
  )
}
