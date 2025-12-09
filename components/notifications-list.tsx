"use client"

import { Calendar, DollarSign, Star, Users, AlertCircle, Clock, Gift, MessageSquare, MoreVertical } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const notifications = [
  {
    id: 1,
    type: "appointment",
    title: "New Appointment Booked",
    description: "Michael Johnson booked a Premium Cut for tomorrow at 2:00 PM",
    time: "2 minutes ago",
    read: false,
    icon: Calendar,
    color: "blue",
  },
  {
    id: 2,
    type: "payment",
    title: "Payment Received",
    description: "David Williams paid $45.00 for Beard Trim + Haircut",
    time: "15 minutes ago",
    read: false,
    icon: DollarSign,
    color: "emerald",
  },
  {
    id: 3,
    type: "review",
    title: "New 5-Star Review",
    description: "James Brown left a 5-star review: 'Best barbershop in town!'",
    time: "1 hour ago",
    read: false,
    icon: Star,
    color: "amber",
  },
  {
    id: 4,
    type: "client",
    title: "New Client Registered",
    description: "Chris Evans created an account and booked their first appointment",
    time: "2 hours ago",
    read: true,
    icon: Users,
    color: "purple",
  },
  {
    id: 5,
    type: "alert",
    title: "Low Inventory Alert",
    description: "Styling Pomade is running low. Only 3 units remaining.",
    time: "3 hours ago",
    read: true,
    icon: AlertCircle,
    color: "red",
  },
  {
    id: 6,
    type: "loyalty",
    title: "Loyalty Milestone",
    description: "Tom Harris reached Gold tier! 1,500 points accumulated.",
    time: "5 hours ago",
    read: true,
    icon: Gift,
    color: "yellow",
  },
  {
    id: 7,
    type: "message",
    title: "New Message",
    description: "Robert Taylor sent you a message about rescheduling",
    time: "1 day ago",
    read: true,
    icon: MessageSquare,
    color: "blue",
  },
]

interface NotificationsListProps {
  filter: string
}

export function NotificationsList({ filter }: NotificationsListProps) {
  const filteredNotifications = filter === "unread" ? notifications.filter((n) => !n.read) : notifications

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.02] via-transparent to-emerald-500/[0.02]" />
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 divide-y divide-border/30">
        {filteredNotifications.map((notification) => (
          <div
            key={notification.id}
            className={cn(
              "p-4 flex items-start gap-4 transition-colors hover:bg-muted/30",
              !notification.read && "bg-emerald-500/5",
            )}
          >
            <div
              className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                notification.color === "blue" && "bg-blue-500/10",
                notification.color === "emerald" && "bg-emerald-500/10",
                notification.color === "amber" && "bg-amber-500/10",
                notification.color === "purple" && "bg-purple-500/10",
                notification.color === "red" && "bg-red-500/10",
                notification.color === "yellow" && "bg-yellow-500/10",
              )}
            >
              <notification.icon
                className={cn(
                  "w-5 h-5",
                  notification.color === "blue" && "text-blue-600",
                  notification.color === "emerald" && "text-emerald-600",
                  notification.color === "amber" && "text-amber-600",
                  notification.color === "purple" && "text-purple-600",
                  notification.color === "red" && "text-red-600",
                  notification.color === "yellow" && "text-yellow-600",
                )}
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className={cn("text-sm text-foreground", !notification.read && "font-semibold")}>
                    {notification.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">{notification.description}</p>
                </div>
                {!notification.read && <div className="w-2 h-2 rounded-full bg-emerald-500 shrink-0 mt-2" />}
              </div>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {notification.time}
                </span>
                <Button variant="ghost" size="sm" className="h-6 px-2 text-[10px]">
                  View
                </Button>
              </div>
            </div>

            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 shrink-0">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </div>
        ))}
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
    </div>
  )
}
