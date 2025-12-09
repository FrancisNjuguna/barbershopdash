"use client"
import {
  Calendar,
  UserPlus,
  Scissors,
  DollarSign,
  Gift,
  Clock,
  MessageSquare,
  FileText,
  Percent,
  Send,
  CreditCard,
  BarChart3,
} from "lucide-react"

const actions = [
  { icon: Calendar, label: "Book Appointment", color: "bg-emerald-500/15 text-emerald-500", featured: true },
  { icon: UserPlus, label: "Add Client", color: "bg-foreground/5 text-foreground/70" },
  { icon: Scissors, label: "New Service", color: "bg-foreground/5 text-foreground/70" },
  { icon: DollarSign, label: "Quick Sale", color: "bg-foreground/5 text-foreground/70" },
  { icon: Gift, label: "Create Promo", color: "bg-foreground/5 text-foreground/70" },
  { icon: Clock, label: "Schedule", color: "bg-foreground/5 text-foreground/70" },
  { icon: MessageSquare, label: "Send Message", color: "bg-foreground/5 text-foreground/70" },
  { icon: FileText, label: "Invoice", color: "bg-foreground/5 text-foreground/70" },
  { icon: Percent, label: "Discount", color: "bg-foreground/5 text-foreground/70" },
  { icon: Send, label: "Notify All", color: "bg-foreground/5 text-foreground/70" },
  { icon: CreditCard, label: "Process Pay", color: "bg-foreground/5 text-foreground/70" },
  { icon: BarChart3, label: "View Reports", color: "bg-foreground/5 text-foreground/70" },
]

export function QuickActions() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-border/50 bg-card/90 backdrop-blur-sm p-3">
      {/* Decorative gradient */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-emerald-500/5 via-transparent to-emerald-500/5" />

      <div className="relative z-10 flex items-center gap-2">
        <span className="text-xs font-semibold text-foreground/80 shrink-0 pr-2 border-r border-border/50">
          Quick Actions
        </span>
        <div className="flex items-center justify-between gap-1.5 flex-1 flex-wrap">
          {actions.map((action) => (
            <button
              key={action.label}
              className={`flex items-center gap-1.5 px-2.5 py-2 rounded-lg border transition-all duration-200 group ${
                action.featured
                  ? "border-emerald-500/30 bg-emerald-500/5 hover:bg-emerald-500/10"
                  : "border-border/30 hover:border-emerald-500/30 hover:bg-emerald-500/5"
              }`}
            >
              <div
                className={`p-1.5 rounded-md ${action.color} group-hover:bg-emerald-500/15 group-hover:text-emerald-500 transition-colors`}
              >
                <action.icon className="w-3 h-3" />
              </div>
              <span className="text-[12px] font-medium text-muted-foreground group-hover:text-foreground transition-colors whitespace-nowrap">
                {action.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
