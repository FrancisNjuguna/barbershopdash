"use client"

import { useState } from "react"
import { AppointmentsHeader } from "./appointments-header"
import { AppointmentsFilters } from "./appointments-filters"
import { AppointmentsWeekView } from "./appointments-week-view"
import { AppointmentsSidebar } from "./appointments-sidebar"
import { AppointmentsTimeline } from "./appointments-timeline"

export function AppointmentsPageContent() {
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [viewMode, setViewMode] = useState<"week" | "day" | "month">("week")
  const [selectedAppointment, setSelectedAppointment] = useState<string | null>(null)

  return (
    <div className="space-y-5">
      <AppointmentsHeader />
      <AppointmentsFilters viewMode={viewMode} setViewMode={setViewMode} />

      <div className="grid grid-cols-12 gap-5">
        {/* Main Calendar/Timeline Area */}
        <div className="col-span-8">
          {viewMode === "week" ? (
            <AppointmentsWeekView selectedDate={selectedDate} onSelectAppointment={setSelectedAppointment} />
          ) : (
            <AppointmentsTimeline selectedDate={selectedDate} onSelectAppointment={setSelectedAppointment} />
          )}
        </div>

        {/* Sidebar */}
        <div className="col-span-4">
          <AppointmentsSidebar
            selectedDate={selectedDate}
            setSelectedDate={setSelectedDate}
            selectedAppointment={selectedAppointment}
          />
        </div>
      </div>
    </div>
  )
}
