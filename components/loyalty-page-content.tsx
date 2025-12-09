"use client"

import { useState } from "react"
import { LoyaltyHeader } from "./loyalty-header"
import { LoyaltyTiers } from "./loyalty-tiers"
import { LoyaltyRewards } from "./loyalty-rewards"
import { LoyaltyMembers } from "./loyalty-members"

export function LoyaltyPageContent() {
  const [activeTab, setActiveTab] = useState<"tiers" | "rewards" | "members">("tiers")

  return (
    <div className="space-y-5">
      <LoyaltyHeader activeTab={activeTab} onTabChange={setActiveTab} />

      {activeTab === "tiers" && <LoyaltyTiers />}
      {activeTab === "rewards" && <LoyaltyRewards />}
      {activeTab === "members" && <LoyaltyMembers />}
    </div>
  )
}
