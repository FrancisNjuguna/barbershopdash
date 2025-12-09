"use client"

import { Bell, Mail, MessageSquare, Calendar, DollarSign, Star, AlertCircle, Smartphone } from "lucide-react"
import { cn } from "@/lib/utils"

const settings = [
  {
    id: "appointments",
    label: "Appointments",
    description: "New bookings and cancellations",
    icon: Calendar,
    enabled: true,
  },
  {
    id: "payments",
    label: "Payments",
    description: "Payment confirmations and refunds",
    icon: DollarSign,
    enabled: true,
  },
  { id: "reviews", label: "Reviews", description: "New ratings and feedback", icon: Star, enabled: true },
  {
    id: "messages",
    label: "Messages",
    description: "Client messages and inquiries",
    icon: MessageSquare,
    enabled: true,
  },
  {
    id: "alerts",
    label: "System Alerts",
    description: "Inventory and system warnings",
    icon: AlertCircle,
    enabled: false,
  },
  { id: "marketing", label: "Marketing", description: "Promotional updates and tips", icon: Mail, enabled: false },
]

export function NotificationsSettings() {
  return (
    <div className="space-y-5">
      {/* Notification Channels */}
      <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.02] via-transparent to-emerald-500/[0.02]" />

        <div className="relative z-10">
          <div className="p-4 border-b border-border/40">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-600/10">
                <Smartphone className="w-4 h-4 text-emerald-600" />
              </div>
              <h3 className="text-sm font-semibold text-foreground">Notification Channels</h3>
            </div>
          </div>

          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between p-3 rounded-xl bg-muted/30">
              <div className="flex items-center gap-3">
                <Bell className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-foreground">Push Notifications</span>
              </div>
              <button className="w-10 h-5 bg-emerald-500 rounded-full relative">
                <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow" />
              </button>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-muted/30">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-foreground">Email Notifications</span>
              </div>
              <button className="w-10 h-5 bg-emerald-500 rounded-full relative">
                <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow" />
              </button>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-muted/30">
              <div className="flex items-center gap-3">
                <MessageSquare className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-foreground">SMS Notifications</span>
              </div>
              <button className="w-10 h-5 bg-muted rounded-full relative">
                <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow" />
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
      </div>

      {/* Notification Types */}
      <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.02] via-transparent to-emerald-500/[0.02]" />

        <div className="relative z-10">
          <div className="p-4 border-b border-border/40">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-600/10">
                <Bell className="w-4 h-4 text-emerald-600" />
              </div>
              <h3 className="text-sm font-semibold text-foreground">Notification Types</h3>
            </div>
          </div>

          <div className="p-4 space-y-2">
            {settings.map((setting) => (
              <div
                key={setting.id}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <setting.icon className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{setting.label}</p>
                    <p className="text-[10px] text-muted-foreground">{setting.description}</p>
                  </div>
                </div>
                <button
                  className={cn(
                    "w-10 h-5 rounded-full relative transition-colors",
                    setting.enabled ? "bg-emerald-500" : "bg-muted",
                  )}
                >
                  <div
                    className={cn(
                      "absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all",
                      setting.enabled ? "right-0.5" : "left-0.5",
                    )}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
      </div>
    </div>
  )
}
