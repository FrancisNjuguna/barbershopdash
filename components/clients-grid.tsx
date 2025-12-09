"use client"

import { Star, Crown, Phone, Mail, Calendar, Scissors, MoreHorizontal, Heart } from "lucide-react"
import { cn } from "@/lib/utils"

const clients = [
  {
    id: "1",
    name: "Marcus Johnson",
    email: "marcus.j@email.com",
    phone: "+1 (555) 123-4567",
    avatar: "MJ",
    isVip: true,
    rating: 5,
    totalVisits: 47,
    totalSpent: 2840,
    lastVisit: "Today",
    favoriteService: "Premium Fade",
    memberSince: "Jan 2022",
    loyaltyPoints: 4250,
    preferredBarber: "James",
  },
  {
    id: "2",
    name: "David Williams",
    email: "david.w@email.com",
    phone: "+1 (555) 234-5678",
    avatar: "DW",
    isVip: true,
    rating: 5,
    totalVisits: 38,
    totalSpent: 2190,
    lastVisit: "Yesterday",
    favoriteService: "Beard Sculpting",
    memberSince: "Mar 2022",
    loyaltyPoints: 3680,
    preferredBarber: "Marcus",
  },
  {
    id: "3",
    name: "Chris Anderson",
    email: "chris.a@email.com",
    phone: "+1 (555) 345-6789",
    avatar: "CA",
    isVip: false,
    rating: 4,
    totalVisits: 23,
    totalSpent: 1250,
    lastVisit: "3 days ago",
    favoriteService: "Classic Cut",
    memberSince: "Aug 2022",
    loyaltyPoints: 1890,
    preferredBarber: "Alex",
  },
  {
    id: "4",
    name: "Michael Brown",
    email: "michael.b@email.com",
    phone: "+1 (555) 456-7890",
    avatar: "MB",
    isVip: false,
    rating: 5,
    totalVisits: 31,
    totalSpent: 1780,
    lastVisit: "1 week ago",
    favoriteService: "Hot Towel Shave",
    memberSince: "May 2022",
    loyaltyPoints: 2540,
    preferredBarber: "James",
  },
  {
    id: "5",
    name: "Robert Taylor",
    email: "robert.t@email.com",
    phone: "+1 (555) 567-8901",
    avatar: "RT",
    isVip: true,
    rating: 5,
    totalVisits: 52,
    totalSpent: 3120,
    lastVisit: "2 days ago",
    favoriteService: "Executive Package",
    memberSince: "Nov 2021",
    loyaltyPoints: 5120,
    preferredBarber: "Marcus",
  },
  {
    id: "6",
    name: "James Wilson",
    email: "james.w@email.com",
    phone: "+1 (555) 678-9012",
    avatar: "JW",
    isVip: false,
    rating: 4,
    totalVisits: 15,
    totalSpent: 820,
    lastVisit: "2 weeks ago",
    favoriteService: "Skin Fade",
    memberSince: "Feb 2023",
    loyaltyPoints: 980,
    preferredBarber: "Alex",
  },
]

interface ClientsGridProps {
  viewMode: "grid" | "list"
  selectedClient: string | null
  onSelectClient: (id: string) => void
  searchQuery: string
}

export function ClientsGrid({ viewMode, selectedClient, onSelectClient, searchQuery }: ClientsGridProps) {
  const filteredClients = clients.filter(
    (client) =>
      client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.phone.includes(searchQuery),
  )

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border/30 bg-gradient-to-br from-card via-card/95 to-card/90 backdrop-blur-xl">
      {/* Premium background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.02] via-transparent to-emerald-600/[0.03]" />
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-emerald-500/5 to-transparent rounded-full blur-3xl" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 p-5">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-emerald-500/10 to-emerald-600/10">
              <Heart className="w-4 h-4 text-emerald-600" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">Client Directory</h3>
              <p className="text-xs text-muted-foreground">{filteredClients.length} clients found</p>
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className={cn("grid gap-4", viewMode === "grid" ? "grid-cols-2" : "grid-cols-1")}>
          {filteredClients.map((client) => (
            <div
              key={client.id}
              onClick={() => onSelectClient(client.id)}
              className={cn(
                "group relative overflow-hidden rounded-xl border transition-all duration-300 cursor-pointer",
                selectedClient === client.id
                  ? "border-emerald-500/50 bg-gradient-to-br from-emerald-500/5 via-emerald-500/3 to-transparent shadow-lg shadow-emerald-500/10"
                  : "border-border/30 bg-gradient-to-br from-white/50 via-white/30 to-white/10 hover:border-emerald-500/30 hover:shadow-md",
              )}
            >
              {/* Selection indicator */}
              {selectedClient === client.id && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-400 to-emerald-600" />
              )}

              {/* VIP Badge */}
              {client.isVip && (
                <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-white text-[10px] font-bold shadow-lg shadow-amber-500/30">
                  <Crown className="w-3 h-3" />
                  VIP
                </div>
              )}

              <div className="p-4">
                {/* Client Info */}
                <div className="flex items-start gap-3 mb-4">
                  <div className="relative">
                    <div
                      className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center text-white text-sm font-bold shadow-lg",
                        client.isVip
                          ? "bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 shadow-amber-500/30"
                          : "bg-gradient-to-br from-emerald-400 via-emerald-500 to-emerald-600 shadow-emerald-500/30",
                      )}
                    >
                      {client.avatar}
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center">
                      <span className="text-[8px] text-white font-bold">{client.rating}</span>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-foreground truncate">{client.name}</h4>
                    <p className="text-xs text-muted-foreground truncate">{client.email}</p>
                    <div className="flex items-center gap-1 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={cn(
                            "w-3 h-3",
                            i < client.rating ? "text-amber-400 fill-amber-400" : "text-muted-foreground/30",
                          )}
                        />
                      ))}
                    </div>
                  </div>
                  <button className="p-1.5 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-muted transition-all">
                    <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                  </button>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  <div className="p-2 rounded-lg bg-muted/30 border border-border/20">
                    <p className="text-[10px] text-muted-foreground mb-0.5">Visits</p>
                    <p className="text-sm font-bold text-foreground">{client.totalVisits}</p>
                  </div>
                  <div className="p-2 rounded-lg bg-muted/30 border border-border/20">
                    <p className="text-[10px] text-muted-foreground mb-0.5">Spent</p>
                    <p className="text-sm font-bold text-emerald-600">${client.totalSpent}</p>
                  </div>
                  <div className="p-2 rounded-lg bg-muted/30 border border-border/20">
                    <p className="text-[10px] text-muted-foreground mb-0.5">Points</p>
                    <p className="text-sm font-bold text-foreground">{client.loyaltyPoints}</p>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs">
                    <Scissors className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-muted-foreground">Favorite:</span>
                    <span className="font-medium text-foreground">{client.favoriteService}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Calendar className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-muted-foreground">Last visit:</span>
                    <span className="font-medium text-foreground">{client.lastVisit}</span>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border/20">
                  <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-muted/40 hover:bg-muted/60 text-xs font-medium text-foreground transition-colors">
                    <Phone className="w-3.5 h-3.5" />
                    Call
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-muted/40 hover:bg-muted/60 text-xs font-medium text-foreground transition-colors">
                    <Mail className="w-3.5 h-3.5" />
                    Email
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-xs font-medium text-white transition-colors shadow-sm">
                    <Calendar className="w-3.5 h-3.5" />
                    Book
                  </button>
                </div>
              </div>

              {/* Bottom accent */}
              <div
                className={cn(
                  "absolute bottom-0 left-0 right-0 h-[2px] transition-opacity",
                  selectedClient === client.id
                    ? "bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-100"
                    : "bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent opacity-0 group-hover:opacity-100",
                )}
              />
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-5 pt-4 border-t border-border/20">
          <p className="text-xs text-muted-foreground">Showing {filteredClients.length} of 2,847 clients</p>
          <div className="flex items-center gap-1">
            {[1, 2, 3, "...", 47].map((page, i) => (
              <button
                key={i}
                className={cn(
                  "w-8 h-8 rounded-lg text-xs font-medium transition-all",
                  page === 1
                    ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-sm"
                    : "text-muted-foreground hover:bg-muted",
                )}
              >
                {page}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
    </div>
  )
}
