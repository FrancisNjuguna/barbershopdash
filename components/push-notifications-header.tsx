"use client"

import { Bell, Plus, Search, Filter, Send, Eye, MousePointerClick, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { PushNotification } from "./push-notifications-content"

interface PushNotificationsHeaderProps {
  notifications: PushNotification[]
  filter: "all" | "draft" | "scheduled" | "sending" | "sent" | "paused"
  setFilter: (filter: "all" | "draft" | "scheduled" | "sending" | "sent" | "paused") => void
  searchQuery: string
  setSearchQuery: (query: string) => void
  onCreateClick: () => void
}

export function PushNotificationsHeader({
  notifications,
  filter,
  setFilter,
  searchQuery,
  setSearchQuery,
  onCreateClick,
}: PushNotificationsHeaderProps) {
  const stats = {
    total: notifications.length,
    sent: notifications.filter((n) => n.status === "sent").length,
    totalSent: notifications.filter((n) => n.status === "sent").reduce((sum, n) => sum + n.recipientCount, 0),
    totalOpened: notifications.filter((n) => n.status === "sent").reduce((sum, n) => sum + n.opened, 0),
    totalClicked: notifications.filter((n) => n.status === "sent").reduce((sum, n) => sum + n.clicked, 0),
    avgOpenRate: notifications.filter((n) => n.status === "sent").length > 0
      ? notifications.filter((n) => n.status === "sent").reduce((sum, n) => sum + n.openRate, 0) / notifications.filter((n) => n.status === "sent").length
      : 0,
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl shadow-2xl shadow-black/5">
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/[0.03] via-transparent to-purple-500/[0.05]" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-purple-500/10 via-purple-500/5 to-transparent rounded-full blur-3xl" />

      <div className="relative z-10 p-6">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-400 via-purple-500 to-purple-600 flex items-center justify-center shadow-xl shadow-purple-500/30">
              <Bell className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground tracking-tight">Push Notifications</h1>
              <p className="text-sm text-muted-foreground mt-0.5">Send instant app notifications to customers</p>
            </div>
          </div>

          <Button
            size="sm"
            onClick={onCreateClick}
            className="h-9 px-4 text-xs bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white shadow-lg shadow-purple-500/25 font-semibold"
          >
            <Plus className="w-3.5 h-3.5 mr-1.5" />
            Create Notification
          </Button>
        </div>

        <div className="flex items-center gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search notifications..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={filter} onValueChange={(value: any) => setFilter(value)}>
            <SelectTrigger className="w-[180px]">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Notifications</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="scheduled">Scheduled</SelectItem>
              <SelectItem value="sending">Sending</SelectItem>
              <SelectItem value="sent">Sent</SelectItem>
              <SelectItem value="paused">Paused</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-4 gap-4">
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-purple-500/30 transition-all duration-300">
            <div className="relative z-10">
              <p className="text-xs font-medium text-muted-foreground mb-1">Total Notifications</p>
              <span className="text-2xl font-bold text-foreground tracking-tight">{stats.total}</span>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-purple-500/30 transition-all duration-300">
            <div className="relative z-10 flex items-center gap-2">
              <Send className="w-4 h-4 text-purple-500" />
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Notifications Sent</p>
                <span className="text-2xl font-bold text-foreground tracking-tight">{stats.totalSent.toLocaleString()}</span>
              </div>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-purple-500/30 transition-all duration-300">
            <div className="relative z-10 flex items-center gap-2">
              <Eye className="w-4 h-4 text-emerald-500" />
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Total Opens</p>
                <span className="text-2xl font-bold text-foreground tracking-tight">{stats.totalOpened.toLocaleString()}</span>
              </div>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-purple-500/30 transition-all duration-300">
            <div className="relative z-10 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-500" />
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Avg. Open Rate</p>
                <span className="text-2xl font-bold text-foreground tracking-tight">{stats.avgOpenRate.toFixed(1)}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />
    </div>
  )
}
