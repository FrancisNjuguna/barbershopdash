"use client"

import { Clock, CheckCircle, AlertCircle, MessageSquare, ChevronRight, MoreVertical } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const tickets = [
  {
    id: "TKT-001",
    subject: "Payment integration not working",
    status: "open",
    priority: "high",
    created: "2 hours ago",
    replies: 3,
    lastReply: "Support Team",
  },
  {
    id: "TKT-002",
    subject: "How to export client data?",
    status: "in-progress",
    priority: "medium",
    created: "1 day ago",
    replies: 5,
    lastReply: "You",
  },
  {
    id: "TKT-003",
    subject: "Calendar sync issues",
    status: "open",
    priority: "high",
    created: "2 days ago",
    replies: 2,
    lastReply: "Support Team",
  },
  {
    id: "TKT-004",
    subject: "Request for new feature",
    status: "resolved",
    priority: "low",
    created: "5 days ago",
    replies: 8,
    lastReply: "Support Team",
  },
  {
    id: "TKT-005",
    subject: "Login issues on mobile",
    status: "resolved",
    priority: "medium",
    created: "1 week ago",
    replies: 4,
    lastReply: "You",
  },
]

export function SupportTickets() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/[0.02] via-transparent to-cyan-500/[0.02]" />
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10">
        <div className="p-4 border-b border-border/40">
          <h3 className="text-sm font-semibold text-foreground">Support Tickets</h3>
        </div>

        <div className="divide-y divide-border/30">
          {tickets.map((ticket) => (
            <div key={ticket.id} className="p-4 hover:bg-muted/30 transition-colors group cursor-pointer">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3">
                  <div
                    className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                      ticket.status === "open" && "bg-amber-500/10",
                      ticket.status === "in-progress" && "bg-blue-500/10",
                      ticket.status === "resolved" && "bg-emerald-500/10",
                    )}
                  >
                    {ticket.status === "open" && <AlertCircle className="w-5 h-5 text-amber-600" />}
                    {ticket.status === "in-progress" && <Clock className="w-5 h-5 text-blue-600" />}
                    {ticket.status === "resolved" && <CheckCircle className="w-5 h-5 text-emerald-600" />}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-mono text-muted-foreground">{ticket.id}</span>
                      <span
                        className={cn(
                          "px-1.5 py-0.5 text-[9px] font-semibold rounded-full capitalize",
                          ticket.status === "open" && "bg-amber-500/10 text-amber-600",
                          ticket.status === "in-progress" && "bg-blue-500/10 text-blue-600",
                          ticket.status === "resolved" && "bg-emerald-500/10 text-emerald-600",
                        )}
                      >
                        {ticket.status.replace("-", " ")}
                      </span>
                      <span
                        className={cn(
                          "px-1.5 py-0.5 text-[9px] font-semibold rounded-full capitalize",
                          ticket.priority === "high" && "bg-red-500/10 text-red-600",
                          ticket.priority === "medium" && "bg-amber-500/10 text-amber-600",
                          ticket.priority === "low" && "bg-gray-500/10 text-gray-600",
                        )}
                      >
                        {ticket.priority}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-foreground">{ticket.subject}</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>

              <div className="flex items-center justify-between pl-13">
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {ticket.created}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageSquare className="w-3 h-3" />
                    {ticket.replies} replies
                  </span>
                  <span>Last: {ticket.lastReply}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
    </div>
  )
}
