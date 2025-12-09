"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Users, DollarSign, Star, BarChart3 } from "lucide-react"
import { useEffect, useState } from "react"

interface TeamStats {
  total: number
  active: number
  totalClients: number
  totalRevenue: string
  avgRating: string
  statusBreakdown: Record<string, number>
  topPerformers: Array<{
    id: string
    name: string
    rating: number
    clientsToday: number
    revenueToday: string
  }>
}

export function TeamAnalytics() {
  const [stats, setStats] = useState<TeamStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('/api/barbers/stats')
        const data = await response.json()
        
        // Always set stats, even if there's an error (API returns default stats)
        if (data.stats) {
          setStats(data.stats)
        } else {
          // Fallback to default stats if API doesn't return stats object
          setStats({
            total: 0,
            active: 0,
            totalClients: 0,
            totalRevenue: '$0.00',
            avgRating: '0.0',
            statusBreakdown: {},
            topPerformers: [],
          })
        }
        
        // Log error if present but don't throw
        if (data.error) {
          console.warn('Stats API warning:', data.error, data.message || '')
        }
      } catch (error) {
        console.error('Error fetching stats:', error)
        // Set default stats on error
        setStats({
          total: 0,
          active: 0,
          totalClients: 0,
          totalRevenue: '$0.00',
          avgRating: '0.0',
          statusBreakdown: {},
          topPerformers: [],
        })
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
    // Refresh stats every 30 seconds
    const interval = setInterval(fetchStats, 30000)
    return () => clearInterval(interval)
  }, [])

  // Show loading state
  if (loading) {
    return (
      <Card className="bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30">
        <CardContent className="p-6">
          <div className="flex items-center justify-center h-32">
            <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
          </div>
        </CardContent>
      </Card>
    )
  }

  // Use default stats if not loaded
  const displayStats = stats || {
    total: 0,
    active: 0,
    totalClients: 0,
    totalRevenue: '$0.00',
    avgRating: '0.0',
    statusBreakdown: {},
    topPerformers: [],
  }

  return (
    <div className="space-y-4">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-emerald-500/10 via-emerald-500/5 to-transparent border-emerald-500/20">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Active Barbers</p>
                <p className="text-2xl font-bold text-foreground">{displayStats.active}</p>
                <p className="text-xs text-emerald-600 mt-1">of {displayStats.total} total</p>
              </div>
              <div className="p-3 rounded-xl bg-emerald-500/20">
                <Users className="w-6 h-6 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-500/10 via-blue-500/5 to-transparent border-blue-500/20">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Today's Clients</p>
                <p className="text-2xl font-bold text-foreground">{displayStats.totalClients}</p>
                <p className="text-xs text-blue-600 mt-1 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  Active today
                </p>
              </div>
              <div className="p-3 rounded-xl bg-blue-500/20">
                <BarChart3 className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-amber-500/10 via-amber-500/5 to-transparent border-amber-500/20">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Revenue Today</p>
                <p className="text-2xl font-bold text-foreground">{displayStats.totalRevenue}</p>
                <p className="text-xs text-amber-600 mt-1 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  Combined
                </p>
              </div>
              <div className="p-3 rounded-xl bg-amber-500/20">
                <DollarSign className="w-6 h-6 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500/10 via-purple-500/5 to-transparent border-purple-500/20">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Avg Rating</p>
                <p className="text-2xl font-bold text-foreground">{displayStats.avgRating}</p>
                <p className="text-xs text-purple-600 mt-1 flex items-center gap-1">
                  <Star className="w-3 h-3 fill-purple-600" />
                  Team average
                </p>
              </div>
              <div className="p-3 rounded-xl bg-purple-500/20">
                <Star className="w-6 h-6 text-purple-600 fill-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Status Breakdown */}
      <Card className="bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30">
        <CardHeader>
          <CardTitle className="text-base font-bold flex items-center gap-2">
            <BarChart3 className="w-4 h-4" />
            Status Breakdown
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.keys(displayStats.statusBreakdown).length > 0 ? (
              Object.entries(displayStats.statusBreakdown).map(([status, count]) => (
              <div
                key={status}
                className="p-4 rounded-xl bg-muted/30 border border-border/20"
              >
                <p className="text-xs text-muted-foreground mb-1 capitalize">{status.replace('-', ' ')}</p>
                <p className="text-2xl font-bold text-foreground">{count}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {((count / stats.total) * 100).toFixed(0)}% of team
                </p>
              </div>
            ))
            ) : (
              <div className="col-span-4 text-center py-4 text-sm text-muted-foreground">
                No status data available
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Top Performers */}
      {displayStats.topPerformers && displayStats.topPerformers.length > 0 && (
        <Card className="bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30">
          <CardHeader>
            <CardTitle className="text-base font-bold flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Top Performers Today
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {displayStats.topPerformers.map((performer, index) => (
                <div
                  key={performer.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-emerald-500/5 via-transparent to-transparent border border-emerald-500/10"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white font-bold text-sm">
                      {index + 1}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{performer.name}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                          {performer.rating}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {performer.clientsToday} clients
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-emerald-600">{performer.revenueToday}</p>
                    <p className="text-xs text-muted-foreground">Revenue</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

