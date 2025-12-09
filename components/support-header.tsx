"use client"

import { Headphones, Ticket, HelpCircle, MessageCircle, Clock, CheckCircle, Plus, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const quickStats = [
  { label: "Open Tickets", value: "3", subtext: "pending", icon: Ticket, trend: "-2", color: "amber" },
  { label: "Avg Response", value: "2h", subtext: "time", icon: Clock, trend: "-30m", color: "emerald" },
  { label: "Resolved", value: "156", subtext: "this month", icon: CheckCircle, trend: "+24", color: "emerald" },
  { label: "Satisfaction", value: "98%", subtext: "rating", icon: Sparkles, trend: "+2%", color: "emerald" },
]

const tabs = [
  { id: "tickets", label: "My Tickets", icon: Ticket },
  { id: "faq", label: "FAQ", icon: HelpCircle },
  { id: "contact", label: "Contact Us", icon: MessageCircle },
]

interface SupportHeaderProps {
  activeTab: string
  onTabChange: (tab: any) => void
}

export function SupportHeader({ activeTab, onTabChange }: SupportHeaderProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl shadow-2xl shadow-black/5">
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/[0.03] via-transparent to-cyan-500/[0.05]" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-cyan-500/10 via-emerald-500/5 to-transparent rounded-full blur-3xl" />

      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 p-6">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 via-cyan-500 to-cyan-600 flex items-center justify-center shadow-xl shadow-cyan-500/30">
                <Headphones className="w-7 h-7 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-br from-white to-gray-100 flex items-center justify-center shadow-lg">
                <Sparkles className="w-3 h-3 text-cyan-500" />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground tracking-tight">Help & Support</h1>
              <p className="text-sm text-muted-foreground mt-0.5">Get help and find answers to your questions</p>
            </div>
          </div>

          <Button
            size="sm"
            className="h-9 px-4 text-xs bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-white shadow-lg shadow-cyan-500/25 font-semibold"
          >
            <Plus className="w-3.5 h-3.5 mr-1.5" />
            New Ticket
          </Button>
        </div>

        <div className="grid grid-cols-4 gap-4 mb-6">
          {quickStats.map((stat) => (
            <div
              key={stat.label}
              className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-cyan-500/30 transition-all duration-300 hover:shadow-lg"
            >
              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-1">{stat.label}</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-foreground tracking-tight">{stat.value}</span>
                    <span className="text-xs text-muted-foreground">{stat.subtext}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-cyan-500/10 to-cyan-600/10">
                    <stat.icon className="w-4 h-4 text-cyan-600" />
                  </div>
                  <span
                    className={cn(
                      "text-[10px] font-semibold px-1.5 py-0.5 rounded-full",
                      stat.color === "emerald"
                        ? "text-emerald-600 bg-emerald-500/10"
                        : "text-amber-600 bg-amber-500/10",
                    )}
                  >
                    {stat.trend}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium transition-all duration-200",
                activeTab === tab.id
                  ? "bg-gradient-to-r from-cyan-500 to-cyan-600 text-white shadow-lg shadow-cyan-500/25"
                  : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <tab.icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
    </div>
  )
}
