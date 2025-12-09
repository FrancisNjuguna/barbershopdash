"use client"

import { Calendar, Clock, Mail, Bell, Plus, FileText, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const scheduledReports = [
  { name: "Weekly Summary", frequency: "Every Monday", time: "9:00 AM", recipients: 3, active: true },
  { name: "Monthly Revenue", frequency: "1st of month", time: "8:00 AM", recipients: 5, active: true },
  { name: "Staff Performance", frequency: "Bi-weekly", time: "10:00 AM", recipients: 2, active: false },
]

const recentActivity = [
  { action: "Downloaded", report: "Q4 Revenue Summary", user: "James D.", time: "2 hours ago" },
  { action: "Generated", report: "Client Analytics", user: "System", time: "5 hours ago" },
  { action: "Shared", report: "Weekly Report", user: "Marcus J.", time: "1 day ago" },
  { action: "Scheduled", report: "Monthly Review", user: "James D.", time: "2 days ago" },
]

export function ReportsSidebar() {
  return (
    <div className="space-y-5">
      {/* Scheduled Reports */}
      <div className="relative overflow-hidden rounded-xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-white/20" />
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-emerald-500/10 to-transparent rounded-full blur-2xl" />

        <div className="relative z-10 p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-600/10">
                <Calendar className="w-4 h-4 text-emerald-600" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground">Scheduled Reports</h3>
                <p className="text-[10px] text-muted-foreground">Auto-generated reports</p>
              </div>
            </div>
            <button className="p-1.5 rounded-lg bg-emerald-500 text-white hover:bg-emerald-600 transition-colors">
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {scheduledReports.map((report, idx) => (
              <div
                key={idx}
                className={cn(
                  "p-3 rounded-lg border transition-all",
                  report.active
                    ? "border-emerald-500/30 bg-gradient-to-br from-emerald-500/5 to-transparent"
                    : "border-border/30 bg-white/30 opacity-60",
                )}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-xs font-semibold text-foreground">{report.name}</p>
                    <p className="text-[10px] text-muted-foreground">{report.frequency}</p>
                  </div>
                  <div
                    className={cn(
                      "w-2 h-2 rounded-full",
                      report.active ? "bg-emerald-500 animate-pulse" : "bg-muted-foreground/30",
                    )}
                  />
                </div>
                <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {report.time}
                  </span>
                  <span className="flex items-center gap-1">
                    <Mail className="w-3 h-3" />
                    {report.recipients} recipients
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
      </div>

      {/* Recent Activity */}
      <div className="relative overflow-hidden rounded-xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-white/20" />

        <div className="relative z-10 p-4">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-600/10">
              <Bell className="w-4 h-4 text-emerald-600" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">Recent Activity</h3>
              <p className="text-[10px] text-muted-foreground">Report actions log</p>
            </div>
          </div>

          <div className="space-y-3">
            {recentActivity.map((activity, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-muted/50 flex items-center justify-center shrink-0">
                  <FileText className="w-3.5 h-3.5 text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-foreground">
                    <span className="font-medium">{activity.user}</span>{" "}
                    <span className="text-muted-foreground">{activity.action.toLowerCase()}</span>{" "}
                    <span className="font-medium">{activity.report}</span>
                  </p>
                  <p className="text-[10px] text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>

          <button className="w-full mt-4 flex items-center justify-center gap-1 text-xs font-medium text-emerald-600 hover:text-emerald-700 transition-colors">
            View All Activity <ChevronRight className="w-3 h-3" />
          </button>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
      </div>

      {/* Quick Export */}
      <div className="relative overflow-hidden rounded-xl border border-border/40 bg-gradient-to-br from-emerald-500/10 via-card to-card/80 backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-transparent" />

        <div className="relative z-10 p-4">
          <div className="text-center">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center mx-auto mb-3 shadow-lg shadow-emerald-500/20">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-sm font-semibold text-foreground mb-1">Quick Export</h3>
            <p className="text-[10px] text-muted-foreground mb-4">Export all data for the current period</p>
            <Button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white text-xs h-9">
              Export All Data
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
