"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MoreVertical, Edit, Trash2, Bell, Eye, MousePointerClick, Calendar, Clock, CheckCircle2 } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { PushNotification } from "./push-notifications-content"
import { cn } from "@/lib/utils"

interface PushNotificationsListProps {
  notifications: PushNotification[]
  onEdit: (notification: PushNotification) => void
  onDelete: (id: string) => void
}

const statusConfig = {
  draft: { label: "Draft", icon: Clock, className: "bg-muted/50 text-muted-foreground border-border/50" },
  scheduled: { label: "Scheduled", icon: Calendar, className: "bg-blue-500/15 text-blue-500 border-blue-500/30" },
  sending: { label: "Sending", icon: Bell, className: "bg-purple-500/15 text-purple-500 border-purple-500/30" },
  sent: { label: "Sent", icon: CheckCircle2, className: "bg-emerald-500/15 text-emerald-500 border-emerald-500/30" },
  paused: { label: "Paused", icon: Clock, className: "bg-amber-500/15 text-amber-500 border-amber-500/30" },
}

export function PushNotificationsList({ notifications, onEdit, onDelete }: PushNotificationsListProps) {
  const formatDate = (dateString: string | null) => {
    if (!dateString) return "Not scheduled"
    const date = new Date(dateString)
    return date.toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit" })
  }

  return (
    <div className="space-y-3">
      {notifications.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground">No push notifications found. Create your first notification!</p>
        </Card>
      ) : (
        notifications.map((notification) => {
          const status = statusConfig[notification.status]
          const StatusIcon = status.icon

          return (
            <Card
              key={notification.id}
              className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 shadow-xl shadow-black/5 hover:shadow-2xl hover:shadow-purple-500/5 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/[0.03] via-transparent to-purple-500/[0.02]" />

              <CardContent className="relative z-10 p-5">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Bell className="w-5 h-5 text-purple-500" />
                          <h3 className="text-lg font-bold text-foreground">{notification.title}</h3>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{notification.body}</p>
                        {notification.actionUrl && (
                          <Badge variant="outline" className="text-xs bg-blue-500/15 text-blue-500 border-blue-500/30 mb-3">
                            Action: {notification.actionUrl}
                          </Badge>
                        )}
                      </div>

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button className="p-1.5 rounded-lg hover:bg-muted/60 transition-colors opacity-0 group-hover:opacity-100 ml-2">
                            <MoreVertical className="w-4 h-4 text-muted-foreground" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                          <DropdownMenuItem onClick={() => onEdit(notification)}>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit Notification
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() => onDelete(notification.id)}
                            className="text-destructive focus:text-destructive"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete Notification
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    <div className="flex items-center gap-3 mb-3">
                      <Badge variant="outline" className={cn("text-xs font-semibold px-2 py-0.5 border", status.className)}>
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {status.label}
                      </Badge>
                      <Badge variant="outline" className="text-xs bg-muted/30 text-muted-foreground border-border/30">
                        {notification.recipientSegment}
                      </Badge>
                      <Badge variant="outline" className="text-xs bg-muted/30 text-muted-foreground border-border/30">
                        {notification.recipientCount} recipients
                      </Badge>
                    </div>

                    {notification.status === "sent" && (
                      <div className="grid grid-cols-4 gap-3 p-3 rounded-lg bg-muted/30">
                        <div>
                          <p className="text-xs text-muted-foreground mb-0.5">Delivered</p>
                          <p className="text-sm font-bold text-foreground">{notification.delivered}</p>
                          <p className="text-[10px] text-muted-foreground">{notification.deliveryRate.toFixed(1)}%</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-0.5">Opened</p>
                          <div className="flex items-center gap-1">
                            <Eye className="w-3.5 h-3.5 text-emerald-500" />
                            <p className="text-sm font-bold text-foreground">{notification.opened}</p>
                          </div>
                          <p className="text-[10px] text-muted-foreground">{notification.openRate.toFixed(1)}%</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-0.5">Clicked</p>
                          <div className="flex items-center gap-1">
                            <MousePointerClick className="w-3.5 h-3.5 text-blue-500" />
                            <p className="text-sm font-bold text-foreground">{notification.clicked}</p>
                          </div>
                          <p className="text-[10px] text-muted-foreground">{notification.clickRate.toFixed(1)}%</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-0.5">Sent</p>
                          <p className="text-sm font-bold text-foreground">{formatDate(notification.sentAt)}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>

              <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
            </Card>
          )
        })
      )}
    </div>
  )
}
