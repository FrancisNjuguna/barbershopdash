"use client"

import {
  Star,
  Crown,
  Phone,
  Mail,
  Calendar,
  Scissors,
  MessageSquare,
  Gift,
  Clock,
  MoreHorizontal,
  ChevronRight,
  Plus,
  User,
  Heart,
  Award,
  Zap,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const clientDetails = {
  id: "1",
  name: "Marcus Johnson",
  email: "marcus.j@email.com",
  phone: "+1 (555) 123-4567",
  address: "123 Main Street, Downtown",
  avatar: "MJ",
  isVip: true,
  rating: 5,
  totalVisits: 47,
  totalSpent: 2840,
  lastVisit: "Today, 2:30 PM",
  nextAppointment: "Dec 15, 10:00 AM",
  favoriteService: "Premium Fade",
  memberSince: "January 2022",
  loyaltyPoints: 4250,
  loyaltyTier: "Platinum",
  preferredBarber: "James Davis",
  notes: "Prefers hot towel before cut. Allergic to certain hair products.",
  tags: ["VIP", "Regular", "Referrer"],
}

const visitHistory = [
  { date: "Dec 6, 2024", service: "Premium Fade", barber: "James", amount: 65, rating: 5 },
  { date: "Nov 22, 2024", service: "Beard Sculpting", barber: "James", amount: 35, rating: 5 },
  { date: "Nov 8, 2024", service: "Executive Package", barber: "Marcus", amount: 120, rating: 5 },
  { date: "Oct 25, 2024", service: "Premium Fade", barber: "James", amount: 65, rating: 5 },
]

const achievements = [
  { icon: Award, label: "Loyal Customer", description: "50+ visits", color: "text-amber-500" },
  { icon: Heart, label: "Top Spender", description: "$2000+", color: "text-rose-500" },
  { icon: Zap, label: "Early Bird", description: "Morning regular", color: "text-blue-500" },
]

interface ClientsSidebarProps {
  selectedClient: string | null
}

export function ClientsSidebar({ selectedClient }: ClientsSidebarProps) {
  if (!selectedClient) {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-border/30 bg-gradient-to-br from-card via-card/95 to-card/90 backdrop-blur-xl h-full min-h-[600px]">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.02] to-transparent" />
        <div className="relative z-10 flex items-center justify-center h-full p-8">
          <div className="text-center">
            <div className="w-16 h-16 rounded-2xl bg-muted/50 flex items-center justify-center mx-auto mb-4">
              <User className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-sm font-semibold text-foreground mb-1">No Client Selected</h3>
            <p className="text-xs text-muted-foreground">Select a client to view their details</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border/30 bg-gradient-to-br from-card via-card/95 to-card/90 backdrop-blur-xl">
      {/* Premium background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.02] via-transparent to-emerald-600/[0.03]" />
      <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-emerald-500/5 to-transparent rounded-full blur-3xl" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
          backgroundSize: "20px 20px",
        }}
      />

      <div className="relative z-10">
        {/* Client Profile Header */}
        <div className="p-5 border-b border-border/20">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 flex items-center justify-center text-white text-lg font-bold shadow-xl shadow-amber-500/30">
                  {clientDetails.avatar}
                </div>
                {clientDetails.isVip && (
                  <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg">
                    <Crown className="w-3.5 h-3.5 text-white" />
                  </div>
                )}
              </div>
              <div>
                <h3 className="text-base font-semibold text-foreground">{clientDetails.name}</h3>
                <div className="flex items-center gap-1 mt-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 text-amber-400 fill-amber-400" />
                  ))}
                  <span className="text-xs text-muted-foreground ml-1">({clientDetails.totalVisits} visits)</span>
                </div>
              </div>
            </div>
            <button className="p-2 rounded-lg hover:bg-muted transition-colors">
              <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {clientDetails.tags.map((tag) => (
              <span
                key={tag}
                className={cn(
                  "px-2 py-0.5 rounded-full text-[10px] font-semibold",
                  tag === "VIP"
                    ? "bg-gradient-to-r from-amber-400/20 to-amber-500/20 text-amber-600 border border-amber-400/30"
                    : "bg-muted text-muted-foreground",
                )}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Contact Actions */}
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" className="flex-1 h-8 text-xs bg-transparent">
              <Phone className="w-3.5 h-3.5 mr-1.5" />
              Call
            </Button>
            <Button size="sm" variant="outline" className="flex-1 h-8 text-xs bg-transparent">
              <Mail className="w-3.5 h-3.5 mr-1.5" />
              Email
            </Button>
            <Button size="sm" variant="outline" className="flex-1 h-8 text-xs bg-transparent">
              <MessageSquare className="w-3.5 h-3.5 mr-1.5" />
              SMS
            </Button>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="p-5 border-b border-border/20">
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-3 rounded-xl bg-gradient-to-br from-emerald-500/5 to-emerald-600/5 border border-emerald-500/10">
              <p className="text-lg font-bold text-emerald-600">${clientDetails.totalSpent}</p>
              <p className="text-[10px] text-muted-foreground">Total Spent</p>
            </div>
            <div className="text-center p-3 rounded-xl bg-gradient-to-br from-muted/50 to-muted/30 border border-border/20">
              <p className="text-lg font-bold text-foreground">{clientDetails.totalVisits}</p>
              <p className="text-[10px] text-muted-foreground">Visits</p>
            </div>
            <div className="text-center p-3 rounded-xl bg-gradient-to-br from-amber-500/5 to-amber-600/5 border border-amber-500/10">
              <p className="text-lg font-bold text-amber-600">{clientDetails.loyaltyPoints}</p>
              <p className="text-[10px] text-muted-foreground">Points</p>
            </div>
          </div>
        </div>

        {/* Loyalty Tier */}
        <div className="p-5 border-b border-border/20">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-xs font-semibold text-foreground flex items-center gap-2">
              <Gift className="w-3.5 h-3.5 text-emerald-500" />
              Loyalty Status
            </h4>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-gradient-to-r from-amber-400 to-amber-500 text-white">
              {clientDetails.loyaltyTier}
            </span>
          </div>
          <div className="relative h-2 rounded-full bg-muted/50 overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full"
              style={{ width: "85%" }}
            />
          </div>
          <p className="text-[10px] text-muted-foreground mt-2">750 points to Diamond tier</p>
        </div>

        {/* Quick Info */}
        <div className="p-5 border-b border-border/20 space-y-3">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-500/10">
              <Scissors className="w-3.5 h-3.5 text-emerald-600" />
            </div>
            <div className="flex-1">
              <p className="text-[10px] text-muted-foreground">Favorite Service</p>
              <p className="text-xs font-semibold text-foreground">{clientDetails.favoriteService}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-500/10">
              <User className="w-3.5 h-3.5 text-emerald-600" />
            </div>
            <div className="flex-1">
              <p className="text-[10px] text-muted-foreground">Preferred Barber</p>
              <p className="text-xs font-semibold text-foreground">{clientDetails.preferredBarber}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-500/10">
              <Calendar className="w-3.5 h-3.5 text-emerald-600" />
            </div>
            <div className="flex-1">
              <p className="text-[10px] text-muted-foreground">Next Appointment</p>
              <p className="text-xs font-semibold text-emerald-600">{clientDetails.nextAppointment}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-500/10">
              <Clock className="w-3.5 h-3.5 text-emerald-600" />
            </div>
            <div className="flex-1">
              <p className="text-[10px] text-muted-foreground">Member Since</p>
              <p className="text-xs font-semibold text-foreground">{clientDetails.memberSince}</p>
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="p-5 border-b border-border/20">
          <h4 className="text-xs font-semibold text-foreground mb-3 flex items-center gap-2">
            <Award className="w-3.5 h-3.5 text-emerald-500" />
            Achievements
          </h4>
          <div className="flex gap-2">
            {achievements.map((achievement) => (
              <div
                key={achievement.label}
                className="flex-1 p-2 rounded-lg bg-muted/30 border border-border/20 text-center"
              >
                <achievement.icon className={cn("w-4 h-4 mx-auto mb-1", achievement.color)} />
                <p className="text-[10px] font-semibold text-foreground">{achievement.label}</p>
                <p className="text-[9px] text-muted-foreground">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Visit History */}
        <div className="p-5">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-xs font-semibold text-foreground flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-emerald-500" />
              Recent Visits
            </h4>
            <button className="text-[10px] text-emerald-600 font-medium hover:underline flex items-center gap-0.5">
              View All <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-2">
            {visitHistory.slice(0, 3).map((visit, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-2.5 rounded-lg bg-muted/30 border border-border/20"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                    <Scissors className="w-3.5 h-3.5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-foreground">{visit.service}</p>
                    <p className="text-[10px] text-muted-foreground">
                      {visit.date} • {visit.barber}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-semibold text-emerald-600">${visit.amount}</p>
                  <div className="flex items-center gap-0.5">
                    {[...Array(visit.rating)].map((_, i) => (
                      <Star key={i} className="w-2.5 h-2.5 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="p-5 border-t border-border/20">
          <Button className="w-full h-10 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg shadow-emerald-500/25 font-semibold">
            <Plus className="w-4 h-4 mr-2" />
            Book Appointment
          </Button>
        </div>
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
    </div>
  )
}
