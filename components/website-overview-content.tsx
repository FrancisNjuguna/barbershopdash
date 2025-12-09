"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Globe,
  FileText,
  HelpCircle,
  Star,
  Image,
  TrendingUp,
  Eye,
  Plus,
  ArrowRight,
  Sparkles,
  BarChart3,
  Clock,
  MessageSquare,
} from "lucide-react"
import { Button } from "@/components/ui/button"

const contentTypes = [
  {
    id: "blogs",
    title: "Blogs",
    description: "Manage articles, posts, and content",
    icon: FileText,
    color: "emerald",
    stats: {
      total: 24,
      published: 18,
      draft: 6,
      views: "12.5K",
      trend: "+15%",
    },
    recent: [
      { title: "5 Trending Haircuts for 2024", views: 1250, status: "published" },
      { title: "Beard Care Essentials", views: 890, status: "published" },
    ],
  },
  {
    id: "faqs",
    title: "FAQs",
    description: "Manage frequently asked questions",
    icon: HelpCircle,
    color: "blue",
    stats: {
      total: 12,
      published: 12,
      draft: 0,
      views: "8.2K",
      trend: "+8%",
    },
    recent: [
      { title: "What services do you offer?", views: 450, status: "published" },
      { title: "Do you accept walk-ins?", views: 320, status: "published" },
    ],
  },
  {
    id: "reviews",
    title: "Reviews",
    description: "Manage customer reviews and testimonials",
    icon: Star,
    color: "amber",
    stats: {
      total: 156,
      published: 142,
      draft: 14,
      views: "45.8K",
      trend: "+22%",
    },
    recent: [
      { title: "Marcus Reed - 5 stars", views: 210, status: "published" },
      { title: "James Wilson - 5 stars", views: 195, status: "published" },
    ],
  },
  {
    id: "gallery",
    title: "Gallery",
    description: "Manage portfolio images and media",
    icon: Image,
    color: "purple",
    stats: {
      total: 48,
      published: 48,
      draft: 0,
      views: "28.3K",
      trend: "+18%",
    },
    recent: [
      { title: "Before & After Collection", views: 1250, status: "published" },
      { title: "Team Portfolio", views: 980, status: "published" },
    ],
  },
]

export function WebsiteOverviewContent() {
  const router = useRouter()

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl shadow-2xl shadow-black/5">
        {/* Premium background effects */}
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/[0.03] via-transparent to-emerald-500/[0.05]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-emerald-500/10 via-emerald-500/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-emerald-500/8 to-transparent rounded-full blur-2xl" />

        {/* Grid pattern overlay */}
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
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400 via-emerald-500 to-emerald-600 flex items-center justify-center shadow-xl shadow-emerald-500/30">
                  <Globe className="w-7 h-7 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-br from-white to-gray-100 flex items-center justify-center shadow-lg">
                  <Sparkles className="w-3 h-3 text-emerald-500" />
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground tracking-tight">Website Management</h1>
                <p className="text-sm text-muted-foreground mt-0.5">Manage your website content, blogs, FAQs, reviews, and gallery</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="h-9 px-3 text-xs border-border/50 bg-card/50 hover:bg-muted/80"
              >
                <BarChart3 className="w-3.5 h-3.5 mr-1.5" />
                Analytics
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="h-9 px-3 text-xs border-border/50 bg-card/50 hover:bg-muted/80"
              >
                <Eye className="w-3.5 h-3.5 mr-1.5" />
                Preview
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-4 gap-4">
            <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-emerald-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/5">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-emerald-500/0 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <p className="text-xs font-medium text-muted-foreground mb-1">Total Content</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-foreground tracking-tight">240</span>
                  <span className="text-xs text-muted-foreground">items</span>
                </div>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-emerald-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/5">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-emerald-500/0 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <p className="text-xs font-medium text-muted-foreground mb-1">Total Views</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-foreground tracking-tight">94.8K</span>
                  <span className="text-xs text-muted-foreground">this month</span>
                </div>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-emerald-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/5">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-emerald-500/0 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <p className="text-xs font-medium text-muted-foreground mb-1">Published</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-foreground tracking-tight">220</span>
                  <span className="text-xs text-muted-foreground">active</span>
                </div>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-emerald-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/5">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-emerald-500/0 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <p className="text-xs font-medium text-muted-foreground mb-1">Draft</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-foreground tracking-tight">20</span>
                  <span className="text-xs text-muted-foreground">pending</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom accent */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
      </div>

      {/* Content Type Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {contentTypes.map((type) => {
          const Icon = type.icon
          const colorClasses = {
            emerald: "from-emerald-400 to-emerald-600 shadow-emerald-500/30",
            blue: "from-blue-400 to-blue-600 shadow-blue-500/30",
            amber: "from-amber-400 to-amber-600 shadow-amber-500/30",
            purple: "from-purple-400 to-purple-600 shadow-purple-500/30",
          }[type.color]

          return (
            <Card
              key={type.id}
              className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 shadow-xl shadow-black/5 hover:shadow-2xl hover:shadow-emerald-500/5 transition-all duration-300 cursor-pointer"
              onClick={() => router.push(`/website/${type.id}`)}
            >
              {/* Premium background */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.03] via-transparent to-emerald-500/[0.02]" />
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${colorClasses.split(' ')[0]} ${colorClasses.split(' ')[1]}/5 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity`} />

              <CardContent className="relative z-10 p-6">
                {/* Header */}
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
                  <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-emerald-500 transition-colors" />
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="p-3 rounded-lg bg-muted/30 border border-border/20">
                    <p className="text-xs text-muted-foreground mb-1">Total</p>
                    <p className="text-lg font-bold text-foreground">{type.stats.total}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-muted/30 border border-border/20">
                    <p className="text-xs text-muted-foreground mb-1">Views</p>
                    <p className="text-lg font-bold text-foreground">{type.stats.views}</p>
                  </div>
                </div>

                {/* Status Badges */}
                <div className="flex items-center gap-2 mb-4">
                  <Badge variant="outline" className="bg-emerald-500/15 text-emerald-500 border-emerald-500/30 text-xs">
                    {type.stats.published} Published
                  </Badge>
                  {type.stats.draft > 0 && (
                    <Badge variant="outline" className="bg-amber-500/15 text-amber-500 border-amber-500/30 text-xs">
                      {type.stats.draft} Draft
                    </Badge>
                  )}
                  <Badge variant="outline" className="bg-blue-500/15 text-blue-500 border-blue-500/30 text-xs">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    {type.stats.trend}
                  </Badge>
                </div>

                {/* Recent Items */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-muted-foreground">Recent</p>
                  {type.recent.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-muted/20 hover:bg-muted/40 transition-colors">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">{item.title}</p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <Eye className="w-3 h-3 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground">{item.views.toLocaleString()} views</span>
                        </div>
                      </div>
                      <Badge
                        variant="outline"
                        className={`text-xs ${
                          item.status === "published"
                            ? "bg-emerald-500/15 text-emerald-500 border-emerald-500/30"
                            : "bg-amber-500/15 text-amber-500 border-amber-500/30"
                        }`}
                      >
                        {item.status}
                      </Badge>
                    </div>
                  ))}
                </div>

                {/* Action Button */}
                <Button
                  className={`w-full mt-4 bg-gradient-to-r ${colorClasses} hover:opacity-90 text-white shadow-lg`}
                  onClick={(e) => {
                    e.stopPropagation()
                    router.push(`/website/${type.id}`)
                  }}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Manage {type.title}
                </Button>
              </CardContent>

              {/* Bottom accent */}
              <div className={`absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-${type.color}-500/30 to-transparent`} />
            </Card>
          )
        })}
      </div>
    </div>
  )
}
