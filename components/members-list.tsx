"use client"

import { Crown, Star, Trophy, Mail, Phone, MoreVertical, Calendar, DollarSign } from "lucide-react"
import { Button } from "@/components/ui/button"

const members = [
  {
    id: "1",
    name: "Sarah Johnson",
    email: "sarah.j@email.com",
    tier: "platinum",
    joined: "Jan 2024",
    spent: "$2,847",
    avatar: "SJ",
    status: "active",
  },
  {
    id: "2",
    name: "Michael Chen",
    email: "m.chen@email.com",
    tier: "premium",
    joined: "Feb 2024",
    spent: "$1,956",
    avatar: "MC",
    status: "active",
  },
  {
    id: "3",
    name: "Emma Williams",
    email: "emma.w@email.com",
    tier: "basic",
    joined: "Mar 2024",
    spent: "$892",
    avatar: "EW",
    status: "active",
  },
  {
    id: "4",
    name: "David Brown",
    email: "d.brown@email.com",
    tier: "premium",
    joined: "Jan 2024",
    spent: "$2,134",
    avatar: "DB",
    status: "active",
  },
  {
    id: "5",
    name: "Lisa Anderson",
    email: "lisa.a@email.com",
    tier: "platinum",
    joined: "Dec 2023",
    spent: "$3,245",
    avatar: "LA",
    status: "active",
  },
  {
    id: "6",
    name: "James Wilson",
    email: "j.wilson@email.com",
    tier: "basic",
    joined: "Apr 2024",
    spent: "$567",
    avatar: "JW",
    status: "active",
  },
]

const tierConfig = {
  platinum: { icon: Trophy, color: "from-purple-400 to-purple-600", bg: "bg-purple-500/10", text: "text-purple-600" },
  premium: { icon: Crown, color: "from-emerald-400 to-emerald-600", bg: "bg-emerald-500/10", text: "text-emerald-600" },
  basic: { icon: Star, color: "from-gray-400 to-gray-600", bg: "bg-gray-500/10", text: "text-gray-600" },
}

interface MembersListProps {
  selectedTier: string
}

export function MembersList({ selectedTier }: MembersListProps) {
  const filteredMembers = selectedTier === "all" ? members : members.filter((m) => m.tier === selectedTier)

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border/30 bg-gradient-to-br from-card/90 via-card/80 to-card/70 backdrop-blur-xl">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5" />
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-emerald-500/5 to-transparent rounded-full blur-3xl" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
          backgroundSize: "30px 30px",
        }}
      />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-border/30">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-600/10">
              <Crown className="w-4 h-4 text-emerald-600" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">Active Members</h3>
              <p className="text-xs text-muted-foreground">{filteredMembers.length} members</p>
            </div>
          </div>
        </div>

        {/* Members List */}
        <div className="p-5 space-y-3">
          {filteredMembers.map((member) => {
            const config = tierConfig[member.tier as keyof typeof tierConfig]
            const TierIcon = config.icon

            return (
              <div
                key={member.id}
                className="group flex items-center gap-4 p-4 rounded-xl border border-border/30 bg-gradient-to-br from-white/40 via-white/20 to-white/10 backdrop-blur-sm hover:border-emerald-500/30 transition-all duration-300"
              >
                {/* Avatar */}
                <div
                  className={`relative w-12 h-12 rounded-xl bg-gradient-to-br ${config.color} flex items-center justify-center text-white font-bold shadow-lg`}
                >
                  {member.avatar}
                  <div className={`absolute -bottom-1 -right-1 p-1 rounded-full bg-card shadow-md`}>
                    <TierIcon className="w-3 h-3 text-emerald-600" />
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm font-semibold text-foreground">{member.name}</p>
                    <span
                      className={`px-2 py-0.5 text-[10px] font-semibold rounded-full ${config.bg} ${config.text} capitalize`}
                    >
                      {member.tier}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{member.email}</p>
                </div>

                {/* Stats */}
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{member.joined}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-xs font-semibold text-foreground">{member.spent}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1">
                  <Button size="sm" variant="ghost" className="h-8 w-8 p-0 hover:bg-emerald-500/10">
                    <Mail className="w-3.5 h-3.5" />
                  </Button>
                  <Button size="sm" variant="ghost" className="h-8 w-8 p-0 hover:bg-emerald-500/10">
                    <Phone className="w-3.5 h-3.5" />
                  </Button>
                  <Button size="sm" variant="ghost" className="h-8 w-8 p-0 hover:bg-emerald-500/10">
                    <MoreVertical className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
    </div>
  )
}
