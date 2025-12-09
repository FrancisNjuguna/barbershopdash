"use client"

import { FileText, Download, Share2, Eye, MoreHorizontal, CheckCircle, Clock, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const reports = [
  {
    id: 1,
    name: "Q4 Revenue Summary",
    type: "Financial",
    generated: "Dec 1, 2024",
    size: "2.4 MB",
    format: "PDF",
    status: "completed",
    downloads: 12,
  },
  {
    id: 2,
    name: "November Client Analytics",
    type: "Clients",
    generated: "Nov 30, 2024",
    size: "1.8 MB",
    format: "PDF",
    status: "completed",
    downloads: 8,
  },
  {
    id: 3,
    name: "Weekly Performance Report",
    type: "Operations",
    generated: "Dec 5, 2024",
    size: "956 KB",
    format: "Excel",
    status: "completed",
    downloads: 24,
  },
  {
    id: 4,
    name: "Staff Monthly Review",
    type: "Staff",
    generated: "Processing...",
    size: "--",
    format: "PDF",
    status: "processing",
    downloads: 0,
  },
  {
    id: 5,
    name: "Inventory Status Report",
    type: "Operations",
    generated: "Dec 4, 2024",
    size: "1.2 MB",
    format: "PDF",
    status: "completed",
    downloads: 5,
  },
  {
    id: 6,
    name: "Growth Metrics Q4",
    type: "Financial",
    generated: "Failed",
    size: "--",
    format: "PDF",
    status: "failed",
    downloads: 0,
  },
]

const statusConfig = {
  completed: { icon: CheckCircle, color: "text-emerald-600", bg: "bg-emerald-500/10", label: "Ready" },
  processing: { icon: Clock, color: "text-blue-600", bg: "bg-blue-500/10", label: "Processing" },
  failed: { icon: AlertCircle, color: "text-red-600", bg: "bg-red-500/10", label: "Failed" },
}

export function ReportsGenerated() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl">
      <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-white/20" />
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10">
        <div className="p-4 border-b border-border/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-600/10">
                <FileText className="w-4 h-4 text-emerald-600" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground">Generated Reports</h3>
                <p className="text-[10px] text-muted-foreground">Your recent report history</p>
              </div>
            </div>
            <Button variant="outline" size="sm" className="h-8 text-xs bg-transparent">
              View All
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/30 bg-muted/30">
                <th className="text-left text-[10px] font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">
                  Report Name
                </th>
                <th className="text-left text-[10px] font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">
                  Type
                </th>
                <th className="text-left text-[10px] font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">
                  Generated
                </th>
                <th className="text-left text-[10px] font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">
                  Size
                </th>
                <th className="text-left text-[10px] font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">
                  Status
                </th>
                <th className="text-right text-[10px] font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {reports.map((report) => {
                const status = statusConfig[report.status as keyof typeof statusConfig]
                return (
                  <tr key={report.id} className="border-b border-border/20 hover:bg-muted/20 transition-colors group">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-600/10 flex items-center justify-center">
                          <FileText className="w-4 h-4 text-emerald-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{report.name}</p>
                          <p className="text-[10px] text-muted-foreground">{report.format} format</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs font-medium text-muted-foreground px-2 py-1 rounded-full bg-muted/50">
                        {report.type}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs text-muted-foreground">{report.generated}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs text-muted-foreground">{report.size}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div
                        className={cn(
                          "inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium",
                          status.bg,
                          status.color,
                        )}
                      >
                        <status.icon className="w-3 h-3" />
                        {status.label}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1.5 rounded-lg hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-colors">
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button className="p-1.5 rounded-lg hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-colors">
                          <Download className="w-3.5 h-3.5" />
                        </button>
                        <button className="p-1.5 rounded-lg hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-colors">
                          <Share2 className="w-3.5 h-3.5" />
                        </button>
                        <button className="p-1.5 rounded-lg hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-colors">
                          <MoreHorizontal className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
    </div>
  )
}
