"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { BarChart3, Eye, Heart, MessageSquare, TrendingUp, Clock, Users } from "lucide-react"
import type { Blog } from "./blogs-management-content"
import { Card, CardContent } from "@/components/ui/card"

interface BlogAnalyticsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  blog: Blog
}

export function BlogAnalyticsDialog({ open, onOpenChange, blog }: BlogAnalyticsDialogProps) {
  // Mock analytics data - in real app, this would come from API
  const analytics = {
    views: {
      total: blog.views,
      today: 45,
      thisWeek: 320,
      thisMonth: 1250,
      trend: "+15%",
    },
    engagement: {
      likes: blog.likes,
      comments: blog.comments,
      shares: 23,
      avgTimeOnPage: "3m 24s",
      bounceRate: "42%",
    },
    traffic: {
      organic: 850,
      direct: 280,
      social: 120,
      referral: 0,
    },
    topReferrers: [
      { source: "Google Search", views: 450 },
      { source: "Facebook", views: 120 },
      { source: "Direct", views: 280 },
      { source: "Twitter", views: 95 },
    ],
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/25">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <div>
              <DialogTitle className="text-xl font-bold">Blog Analytics</DialogTitle>
              <DialogDescription>{blog.title}</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-5 mt-4">
          {/* Overview Stats */}
          <div className="grid grid-cols-4 gap-4">
            <Card className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Eye className="w-4 h-4 text-emerald-500" />
                <p className="text-xs text-muted-foreground">Total Views</p>
              </div>
              <p className="text-2xl font-bold">{analytics.views.total.toLocaleString()}</p>
              <p className="text-xs text-emerald-500 mt-1">{analytics.views.trend}</p>
            </Card>
            <Card className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Heart className="w-4 h-4 text-red-500" />
                <p className="text-xs text-muted-foreground">Likes</p>
              </div>
              <p className="text-2xl font-bold">{analytics.engagement.likes}</p>
            </Card>
            <Card className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <MessageSquare className="w-4 h-4 text-blue-500" />
                <p className="text-xs text-muted-foreground">Comments</p>
              </div>
              <p className="text-2xl font-bold">{analytics.engagement.comments}</p>
            </Card>
            <Card className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-4 h-4 text-amber-500" />
                <p className="text-xs text-muted-foreground">Avg. Time</p>
              </div>
              <p className="text-2xl font-bold">{analytics.engagement.avgTimeOnPage}</p>
            </Card>
          </div>

          {/* View Breakdown */}
          <Card>
            <CardContent className="p-5">
              <h3 className="text-sm font-bold mb-4">View Breakdown</h3>
              <div className="grid grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Today</p>
                  <p className="text-lg font-bold">{analytics.views.today}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">This Week</p>
                  <p className="text-lg font-bold">{analytics.views.thisWeek}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">This Month</p>
                  <p className="text-lg font-bold">{analytics.views.thisMonth}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Trend</p>
                  <p className="text-lg font-bold text-emerald-500">{analytics.views.trend}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Traffic Sources */}
          <Card>
            <CardContent className="p-5">
              <h3 className="text-sm font-bold mb-4">Traffic Sources</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-sm">Organic Search</span>
                  </div>
                  <span className="text-sm font-bold">{analytics.traffic.organic}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                    <span className="text-sm">Direct</span>
                  </div>
                  <span className="text-sm font-bold">{analytics.traffic.direct}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-purple-500" />
                    <span className="text-sm">Social Media</span>
                  </div>
                  <span className="text-sm font-bold">{analytics.traffic.social}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-amber-500" />
                    <span className="text-sm">Referral</span>
                  </div>
                  <span className="text-sm font-bold">{analytics.traffic.referral}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Top Referrers */}
          <Card>
            <CardContent className="p-5">
              <h3 className="text-sm font-bold mb-4">Top Referrers</h3>
              <div className="space-y-2">
                {analytics.topReferrers.map((referrer, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-muted/30">
                    <span className="text-sm">{referrer.source}</span>
                    <span className="text-sm font-bold">{referrer.views} views</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Engagement Metrics */}
          <Card>
            <CardContent className="p-5">
              <h3 className="text-sm font-bold mb-4">Engagement Metrics</h3>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Shares</p>
                  <p className="text-lg font-bold">{analytics.engagement.shares}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Bounce Rate</p>
                  <p className="text-lg font-bold">{analytics.engagement.bounceRate}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Avg. Time</p>
                  <p className="text-lg font-bold">{analytics.engagement.avgTimeOnPage}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  )
}
