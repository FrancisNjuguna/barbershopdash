"use client"

import { useState } from "react"
import { ScheduleHeader } from "./schedule-header"
import { ScheduleCalendar } from "./schedule-calendar"
import { ScheduleSidebar } from "./schedule-sidebar"

export function SchedulePageContent() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())
  const [view, setView] = useState<"day" | "week" | "month">("week")

  return (
    <div className="space-y-5">
      <ScheduleHeader selectedDate={selectedDate} view={view} onViewChange={setView} />

      <div className="grid grid-cols-12 gap-5">
        <div className="col-span-9">
          <ScheduleCalendar selectedDate={selectedDate} onDateChange={setSelectedDate} view={view} />
        </div>
        <div className="col-span-3">
          <ScheduleSidebar selectedDate={selectedDate} />
        </div>
      </div>
    </div>
  )
}
