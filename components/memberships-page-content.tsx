"use client"

import { useState } from "react"
import { MembershipsHeader } from "./memberships-header"
import { MembershipsTiers } from "./memberships-tiers"
import { MembersStats } from "./members-stats"
import { MembersList } from "./members-list"
import { MembershipAnalytics } from "./membership-analytics"

export function MembershipsPageContent() {
  const [selectedTier, setSelectedTier] = useState<string>("all")

  return (
    <div className="space-y-5">
      <MembershipsHeader />

      {/* Membership Tiers Overview */}
      <MembershipsTiers selectedTier={selectedTier} onSelectTier={setSelectedTier} />

      <div className="grid grid-cols-12 gap-5">
        {/* Members Stats & Analytics */}
        <div className="col-span-8 space-y-5">
          <MembersStats />
          <MembersList selectedTier={selectedTier} />
        </div>

        {/* Right Sidebar */}
        <div className="col-span-4 space-y-5">
          <MembershipAnalytics />
        </div>
      </div>
    </div>
  )
}
