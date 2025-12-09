"use client"

import { Button } from "@/components/ui/button"
import { Download, FileSpreadsheet, FileText, Mail } from "lucide-react"
import type { Barber } from "./team-page-content"

interface TeamExportProps {
  barbers: Barber[]
}

export function TeamExport({ barbers }: TeamExportProps) {
  const exportToCSV = () => {
    const headers = [
      "Name",
      "Email",
      "Phone",
      "Role",
      "Specialty",
      "Experience",
      "Status",
      "Rating",
      "Clients Today",
      "Revenue Today",
    ]

    const rows = barbers.map((barber) => [
      barber.name,
      barber.email,
      barber.phone,
      barber.role,
      barber.specialty,
      barber.experience,
      barber.status,
      barber.rating.toString(),
      barber.clientsToday.toString(),
      barber.revenueToday,
    ])

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(",")),
    ].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    const url = URL.createObjectURL(blob)
    link.setAttribute("href", url)
    link.setAttribute("download", `trimz-team-export-${new Date().toISOString().split("T")[0]}.csv`)
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const exportToJSON = () => {
    const dataStr = JSON.stringify(barbers, null, 2)
    const blob = new Blob([dataStr], { type: "application/json" })
    const link = document.createElement("a")
    const url = URL.createObjectURL(blob)
    link.setAttribute("href", url)
    link.setAttribute("download", `trimz-team-export-${new Date().toISOString().split("T")[0]}.json`)
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const exportSchedule = () => {
    const scheduleData = barbers.map((barber) => ({
      name: barber.name,
      email: barber.email,
      schedule: barber.schedule,
      holidays: barber.holidays,
      offDays: barber.offDays,
    }))

    const csvHeaders = ["Name", "Email", "Day", "Start Time", "End Time", "Available"]
    const csvRows: string[] = []

    scheduleData.forEach((barber) => {
      Object.entries(barber.schedule).forEach(([day, schedule]) => {
        csvRows.push(
          [
            barber.name,
            barber.email,
            day,
            schedule.start,
            schedule.end,
            schedule.available ? "Yes" : "No",
          ].map((cell) => `"${cell}"`).join(",")
        )
      })
    })

    const csvContent = [csvHeaders.join(","), ...csvRows].join("\n")
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    const url = URL.createObjectURL(blob)
    link.setAttribute("href", url)
    link.setAttribute("download", `trimz-schedules-${new Date().toISOString().split("T")[0]}.csv`)
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={exportToCSV}
        className="h-9 px-3 text-xs border-border/50 bg-card/50 hover:bg-muted/80"
      >
        <FileSpreadsheet className="w-3.5 h-3.5 mr-1.5" />
        Export CSV
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={exportToJSON}
        className="h-9 px-3 text-xs border-border/50 bg-card/50 hover:bg-muted/80"
      >
        <FileText className="w-3.5 h-3.5 mr-1.5" />
        Export JSON
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={exportSchedule}
        className="h-9 px-3 text-xs border-border/50 bg-card/50 hover:bg-muted/80"
      >
        <Download className="w-3.5 h-3.5 mr-1.5" />
        Export Schedules
      </Button>
    </div>
  )
}

