"use client"

import { useState } from "react"
import { QueueHeader } from "./queue-header"
import { QueueBoard } from "./queue-board"
import { QueueSidebar } from "./queue-sidebar"

export function QueuePageContent() {
  const [view, setView] = useState<"board" | "list">("board")

  return (
    <div className="space-y-5">
      <QueueHeader view={view} onViewChange={setView} />

      <div className="grid grid-cols-12 gap-5">
        <div className="col-span-9">
          <QueueBoard view={view} />
        </div>
        <div className="col-span-3">
          <QueueSidebar />
        </div>
      </div>
    </div>
  )
}
