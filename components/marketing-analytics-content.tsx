"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Mail,
  MessageSquare,
  Bell,
  Tag,
  Download,
  Calendar,
  Target,
  Users,
  DollarSign,
} from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function MarketingAnalyticsContent() {
  // Mock analytics data
  const channelPerformance = [
    { channel: "Email", sent: 1250, delivered: 1200, opened: 816, clicked: 150, revenue: 12450, openRate: 68, clickRate: 12.5 },
    { channel: "SMS", sent: 892, delivered: 875, opened: 875, clicked: 210, revenue: 8900, openRate: 100, clickRate: 24 },
    { channel: "Push", sent: 2450, delivered: 2400, opened: 1080, clicked: 441, revenue: 15600, openRate: 45, clickRate: 18.4 },
  ]

  const campaignPerformance = [
    { name: "Welcome Series", channel: "Email", sent: 120, opens: 85, clicks: 24, revenue: 1080, roi: 320 },
    { name: "Flash Sale Alert", channel: "SMS", sent: 300, opens: 295, clicks: 89, revenue: 2670, roi: 450 },
    { name: "Holiday Promotion", channel: "Email", sent: 500, opens: 340, clicks: 68, revenue: 3400, roi: 280 },
  ]

  const segmentPerformance = [
    { segment: "Inactive Customers", campaigns: 8, sent: 245, opened: 98, revenue: 1960, conversionRate: 40 },
    { segment: "VIP Members", campaigns: 5, sent: 89, opened: 76, revenue: 3800, conversionRate: 85.4 },
    { segment: "New Customers", campaigns: 12, sent: 156, opened: 124, revenue: 2480, conversionRate: 79.5 },
  ]

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl shadow-2xl shadow-black/5">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/[0.03] via-transparent to-purple-500/[0.05]" />

        <div className="relative z-10 p-6">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-400 via-purple-500 to-purple-600 flex items-center justify-center shadow-xl shadow-purple-500/30">
                <BarChart3 className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground tracking-tight">Marketing Analytics</h1>
                <p className="text-sm text-muted-foreground mt-0.5">Comprehensive insights across all marketing channels</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Select defaultValue="month">
                <SelectTrigger className="w-[150px]">
                  <Calendar className="w-4 h-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                  <SelectItem value="year">This Year</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>

          {/* Overview Stats */}
          <div className="grid grid-cols-4 gap-4">
            <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4">
              <div className="relative z-10">
                <p className="text-xs font-medium text-muted-foreground mb-1">Total Reach</p>
                <span className="text-2xl font-bold text-foreground tracking-tight">4.6K</span>
                <p className="text-xs text-emerald-500 mt-1">+18% from last month</p>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4">
              <div className="relative z-10">
                <p className="text-xs font-medium text-muted-foreground mb-1">Total Revenue</p>
                <span className="text-2xl font-bold text-foreground tracking-tight">$36.9K</span>
                <p className="text-xs text-emerald-500 mt-1">+22% from last month</p>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4">
              <div className="relative z-10">
                <p className="text-xs font-medium text-muted-foreground mb-1">Avg. Engagement</p>
                <span className="text-2xl font-bold text-foreground tracking-tight">71%</span>
                <p className="text-xs text-emerald-500 mt-1">+5.2% from last month</p>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4">
              <div className="relative z-10">
                <p className="text-xs font-medium text-muted-foreground mb-1">ROI</p>
                <span className="text-2xl font-bold text-foreground tracking-tight">350%</span>
                <p className="text-xs text-emerald-500 mt-1">+45% from last month</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Channel Performance */}
      <Card>
        <CardContent className="p-5">
          <h2 className="text-lg font-bold mb-4">Channel Performance</h2>
          <div className="space-y-3">
            {channelPerformance.map((channel, idx) => {
              const ChannelIcon = channel.channel === "Email" ? Mail : channel.channel === "SMS" ? MessageSquare : Bell
              return (
                <div key={idx} className="p-4 rounded-lg bg-muted/30 border border-border/20">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <ChannelIcon className="w-5 h-5 text-purple-500" />
                      <h3 className="text-sm font-bold text-foreground">{channel.channel}</h3>
                    </div>
                    <Badge variant="outline" className="bg-emerald-500/15 text-emerald-500 border-emerald-500/30">
                      ${channel.revenue.toLocaleString()} revenue
                    </Badge>
                  </div>
                  <div className="grid grid-cols-5 gap-3">
                    <div>
                      <p className="text-xs text-muted-foreground mb-0.5">Sent</p>
                      <p className="text-sm font-bold text-foreground">{channel.sent}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-0.5">Opened</p>
                      <p className="text-sm font-bold text-emerald-500">{channel.opened}</p>
                      <p className="text-[10px] text-muted-foreground">{channel.openRate}%</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-0.5">Clicked</p>
                      <p className="text-sm font-bold text-blue-500">{channel.clicked}</p>
                      <p className="text-[10px] text-muted-foreground">{channel.clickRate}%</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-0.5">Revenue</p>
                      <p className="text-sm font-bold text-emerald-500">${channel.revenue.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-0.5">ROI</p>
                      <div className="flex items-center gap-1">
                        <TrendingUp className="w-3 h-3 text-emerald-500" />
                        <p className="text-sm font-bold text-emerald-500">{(channel.revenue / 100 * 100).toFixed(0)}%</p>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Campaign Performance */}
      <div className="grid grid-cols-12 gap-5">
        <div className="col-span-7">
          <Card>
            <CardContent className="p-5">
              <h2 className="text-lg font-bold mb-4">Top Performing Campaigns</h2>
              <div className="space-y-3">
                {campaignPerformance.map((campaign, idx) => {
                  const ChannelIcon = campaign.channel === "Email" ? Mail : MessageSquare
                  return (
                    <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/20">
                      <div className="flex items-center gap-3 flex-1">
                        <ChannelIcon className="w-4 h-4 text-purple-500" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-foreground truncate">{campaign.name}</p>
                          <p className="text-xs text-muted-foreground">{campaign.channel}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-xs text-muted-foreground">Revenue</p>
                          <p className="text-sm font-bold text-emerald-500">${campaign.revenue.toLocaleString()}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-muted-foreground">ROI</p>
                          <div className="flex items-center gap-1">
                            <TrendingUp className="w-3 h-3 text-emerald-500" />
                            <p className="text-sm font-bold text-emerald-500">{campaign.roi}%</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="col-span-5">
          <Card>
            <CardContent className="p-5">
              <h2 className="text-lg font-bold mb-4">Segment Performance</h2>
              <div className="space-y-3">
                {segmentPerformance.map((segment, idx) => (
                  <div key={idx} className="p-3 rounded-lg bg-muted/30 border border-border/20">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-sm font-semibold text-foreground">{segment.segment}</h3>
                      <Badge variant="outline" className="bg-purple-500/15 text-purple-500 border-purple-500/30 text-xs">
                        {segment.conversionRate.toFixed(1)}%
                      </Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div>
                        <p className="text-muted-foreground">Sent</p>
                        <p className="font-bold">{segment.sent}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Opened</p>
                        <p className="font-bold text-emerald-500">{segment.opened}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Revenue</p>
                        <p className="font-bold text-emerald-500">${segment.revenue}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
