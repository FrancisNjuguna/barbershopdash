"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Megaphone,
  Mail,
  MessageSquare,
  Bell,
  Tag,
  Users,
  TrendingUp,
  Target,
  Sparkles,
  Plus,
  ArrowRight,
  BarChart3,
  Calendar,
  Zap,
  Award,
} from "lucide-react"

const campaignTypes = [
  {
    id: "email",
    title: "Email Campaigns",
    description: "Send targeted emails to customers",
    icon: Mail,
    color: "blue",
    stats: { total: 24, active: 8, sent: 156, openRate: "68%", clickRate: "12%" },
    recent: [
      { name: "Welcome Series", status: "active", recipients: 120, opens: 85 },
      { name: "Holiday Promotion", status: "scheduled", recipients: 500, opens: 0 },
    ],
  },
  {
    id: "sms",
    title: "SMS Campaigns",
    description: "Reach customers via text messages",
    icon: MessageSquare,
    color: "emerald",
    stats: { total: 18, active: 5, sent: 892, deliveryRate: "98%", clickRate: "24%" },
    recent: [
      { name: "Appointment Reminders", status: "active", recipients: 45, opens: 42 },
      { name: "Flash Sale Alert", status: "completed", recipients: 300, opens: 287 },
    ],
  },
  {
    id: "push",
    title: "Push Notifications",
    description: "Send instant app notifications",
    icon: Bell,
    color: "purple",
    stats: { total: 32, active: 12, sent: 2450, openRate: "45%", clickRate: "18%" },
    recent: [
      { name: "New Service Available", status: "active", recipients: 1200, opens: 540 },
      { name: "Booking Confirmation", status: "active", recipients: 850, opens: 382 },
    ],
  },
  {
    id: "promos",
    title: "Promotions & Discounts",
    description: "Create and manage special offers",
    icon: Tag,
    color: "amber",
    stats: { total: 15, active: 6, redeemed: 342, conversionRate: "28%", revenue: "$8,450" },
    recent: [
      { name: "20% Off First Visit", status: "active", recipients: 200, opens: 156 },
      { name: "Referral Bonus", status: "active", recipients: 150, opens: 89 },
    ],
  },
]

const quickStats = [
  { label: "Total Campaigns", value: "89", subtext: "across all channels", icon: Megaphone, trend: "+12 this month" },
  { label: "Active Campaigns", value: "31", subtext: "running now", icon: Zap, trend: "+5" },
  { label: "Total Reach", value: "12.5K", subtext: "customers", icon: Users, trend: "+18%" },
  { label: "Avg. Engagement", value: "42%", subtext: "open rate", icon: TrendingUp, trend: "+5.2%" },
]

const customerSegments = [
  { name: "Inactive Customers", count: 245, description: "No visit in 90+ days", color: "red" },
  { name: "VIP Members", count: 89, description: "Top 10% spenders", color: "amber" },
  { name: "New Customers", count: 156, description: "Joined last 30 days", color: "emerald" },
  { name: "At Risk", count: 78, description: "Declining engagement", color: "orange" },
]

export function MarketingDashboardContent() {
  const router = useRouter()

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl shadow-2xl shadow-black/5">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/[0.03] via-transparent to-purple-500/[0.05]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-purple-500/10 via-purple-500/5 to-transparent rounded-full blur-3xl" />

        <div className="relative z-10 p-6">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-400 via-purple-500 to-purple-600 flex items-center justify-center shadow-xl shadow-purple-500/30">
                  <Megaphone className="w-7 h-7 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-br from-white to-gray-100 flex items-center justify-center shadow-lg">
                  <Sparkles className="w-3 h-3 text-purple-500" />
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground tracking-tight">Marketing Hub</h1>
                <p className="text-sm text-muted-foreground mt-0.5">Manage campaigns, promotions, and customer engagement</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="h-9 px-3 text-xs border-border/50 bg-card/50 hover:bg-muted/80"
                onClick={() => router.push("/marketing/analytics")}
              >
                <BarChart3 className="w-3.5 h-3.5 mr-1.5" />
                Analytics
              </Button>
              <Button
                size="sm"
                onClick={() => router.push("/marketing/campaigns/new")}
                className="h-9 px-4 text-xs bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white shadow-lg shadow-purple-500/25 font-semibold"
              >
                <Plus className="w-3.5 h-3.5 mr-1.5" />
                New Campaign
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-4 gap-4">
            {quickStats.map((stat) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.label}
                  className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-purple-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/5"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 via-purple-500/0 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative z-10 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground mb-1">{stat.label}</p>
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-foreground tracking-tight">{stat.value}</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{stat.subtext}</p>
                    </div>
                    <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500/10 to-purple-600/10 group-hover:from-purple-500/20 group-hover:to-purple-600/20 transition-colors">
                      <Icon className="w-5 h-5 text-purple-600" />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />
      </div>

      {/* Campaign Types Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {campaignTypes.map((type) => {
          const Icon = type.icon
          const colorClasses = {
            blue: "from-blue-400 to-blue-600 shadow-blue-500/30",
            emerald: "from-emerald-400 to-emerald-600 shadow-emerald-500/30",
            purple: "from-purple-400 to-purple-600 shadow-purple-500/30",
            amber: "from-amber-400 to-amber-600 shadow-amber-500/30",
          }[type.color]

          return (
            <Card
              key={type.id}
              className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 shadow-xl shadow-black/5 hover:shadow-2xl hover:shadow-purple-500/5 transition-all duration-300 cursor-pointer"
              onClick={() => router.push(`/marketing/${type.id}`)}
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${colorClasses.split(' ')[0]} ${colorClasses.split(' ')[1]}/5 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity`} />

              <CardContent className="relative z-10 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorClasses} flex items-center justify-center shadow-lg`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground">{type.title}</h3>
                      <p className="text-xs text-muted-foreground">{type.description}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-purple-500 transition-colors" />
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="p-3 rounded-lg bg-muted/30 border border-border/20">
                    <p className="text-xs text-muted-foreground mb-1">Total</p>
                    <p className="text-lg font-bold text-foreground">{type.stats.total}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-muted/30 border border-border/20">
                    <p className="text-xs text-muted-foreground mb-1">Active</p>
                    <p className="text-lg font-bold text-emerald-500">{type.stats.active}</p>
                  </div>
                </div>

                {/* Performance Metrics */}
                <div className="flex items-center gap-2 mb-4">
                  <Badge variant="outline" className="bg-emerald-500/15 text-emerald-500 border-emerald-500/30 text-xs">
                    {type.stats.openRate || type.stats.deliveryRate || type.stats.conversionRate}
                  </Badge>
                  {type.stats.clickRate && (
                    <Badge variant="outline" className="bg-blue-500/15 text-blue-500 border-blue-500/30 text-xs">
                      {type.stats.clickRate} CTR
                    </Badge>
                  )}
                </div>

                {/* Recent Campaigns */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-muted-foreground">Recent</p>
                  {type.recent.map((campaign, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-muted/20 hover:bg-muted/40 transition-colors">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">{campaign.name}</p>
                        <p className="text-xs text-muted-foreground">{campaign.recipients} recipients</p>
                      </div>
                      <Badge
                        variant="outline"
                        className={`text-xs ${
                          campaign.status === "active"
                            ? "bg-emerald-500/15 text-emerald-500 border-emerald-500/30"
                            : campaign.status === "scheduled"
                              ? "bg-blue-500/15 text-blue-500 border-blue-500/30"
                              : "bg-muted/50 text-muted-foreground border-border/50"
                        }`}
                      >
                        {campaign.status}
                      </Badge>
                    </div>
                  ))}
                </div>

                <Button
                  className={`w-full mt-4 bg-gradient-to-r ${colorClasses} hover:opacity-90 text-white shadow-lg`}
                  onClick={(e) => {
                    e.stopPropagation()
                    router.push(`/marketing/${type.id}`)
                  }}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Manage {type.title}
                </Button>
              </CardContent>

              <div className={`absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-${type.color}-500/30 to-transparent`} />
            </Card>
          )
        })}
      </div>

      {/* Customer Segments */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center shadow-lg">
                <Target className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-foreground">Customer Segments</h2>
                <p className="text-sm text-muted-foreground">Target specific customer groups</p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => router.push("/marketing/segments")}
            >
              View All <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>

          <div className="grid grid-cols-4 gap-4">
            {customerSegments.map((segment) => (
              <div
                key={segment.name}
                className="p-4 rounded-xl border border-border/30 bg-gradient-to-br from-card/50 to-card/30 hover:border-purple-500/30 transition-all cursor-pointer"
                onClick={() => router.push(`/marketing/segments?segment=${segment.name.toLowerCase().replace(' ', '-')}`)}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-bold text-foreground">{segment.name}</h3>
                  <Badge
                    variant="outline"
                    className={`text-xs bg-${segment.color}-500/15 text-${segment.color}-500 border-${segment.color}-500/30`}
                  >
                    {segment.count}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">{segment.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
