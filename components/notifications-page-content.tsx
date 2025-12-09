"use client"

import { useState } from "react"
import { NotificationsHeader } from "./notifications-header"
import { NotificationsList } from "./notifications-list"
import { NotificationsSettings } from "./notifications-settings"

export function NotificationsPageContent() {
  const [activeTab, setActiveTab] = useState<"all" | "unread" | "settings">("all")

  return (
    <div className="space-y-5">
      <NotificationsHeader activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="grid grid-cols-12 gap-5">
        <div className="col-span-8">
          <NotificationsList filter={activeTab} />
        </div>
        <div className="col-span-4">
          <NotificationsSettings />
        </div>
      </div>
    </div>
  )
}
