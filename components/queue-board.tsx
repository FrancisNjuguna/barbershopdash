"use client"

import { Clock, Scissors, MoreVertical, Phone, Play, Pause, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const columns = [
  {
    id: "waiting",
    title: "Waiting",
    color: "amber",
    count: 5,
    clients: [
      {
        id: 1,
        name: "Michael Brown",
        service: "Classic Haircut",
        time: "12m",
        position: 1,
        phone: "+1 555-0123",
        priority: "normal",
      },
      {
        id: 2,
        name: "David Wilson",
        service: "Beard Trim",
        time: "8m",
        position: 2,
        phone: "+1 555-0124",
        priority: "vip",
      },
      {
        id: 3,
        name: "James Taylor",
        service: "Full Service",
        time: "5m",
        position: 3,
        phone: "+1 555-0125",
        priority: "normal",
      },
      {
        id: 4,
        name: "Robert Lee",
        service: "Kids Cut",
        time: "3m",
        position: 4,
        phone: "+1 555-0126",
        priority: "normal",
      },
      {
        id: 5,
        name: "Chris Evans",
        service: "Fade + Design",
        time: "1m",
        position: 5,
        phone: "+1 555-0127",
        priority: "new",
      },
    ],
  },
  {
    id: "in-progress",
    title: "In Progress",
    color: "blue",
    count: 4,
    clients: [
      { id: 6, name: "Alex Johnson", service: "Premium Cut", barber: "Marcus", progress: 75, startTime: "10:30 AM" },
      { id: 7, name: "Tom Harris", service: "Beard Shape", barber: "Derek", progress: 45, startTime: "10:45 AM" },
      { id: 8, name: "Sam White", service: "Classic Cut", barber: "Andre", progress: 90, startTime: "10:15 AM" },
      { id: 9, name: "Nick Clark", service: "Full Service", barber: "Marcus", progress: 30, startTime: "11:00 AM" },
    ],
  },
  {
    id: "completed",
    title: "Completed",
    color: "emerald",
    count: 12,
    clients: [
      { id: 10, name: "Kevin Martin", service: "Classic Cut", barber: "Derek", completedAt: "10:28 AM", rating: 5 },
      { id: 11, name: "Paul Adams", service: "Beard Trim", barber: "Andre", completedAt: "10:15 AM", rating: 5 },
      { id: 12, name: "Ryan Scott", service: "Premium Cut", barber: "Marcus", completedAt: "10:02 AM", rating: 4 },
    ],
  },
]

interface QueueBoardProps {
  view: "board" | "list"
}

export function QueueBoard({ view }: QueueBoardProps) {
  if (view === "list") {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.02] via-transparent to-emerald-500/[0.02]" />
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        />

        <div className="relative z-10">
          <div className="p-4 border-b border-border/40">
            <h3 className="text-sm font-semibold text-foreground">All Queue Items</h3>
          </div>
          <div className="divide-y divide-border/30">
            {columns
              .flatMap((col) => col.clients)
              .slice(0, 8)
              .map((client: any, idx) => (
                <div key={client.id} className="p-4 hover:bg-muted/30 transition-colors flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white text-xs font-bold">
                    {client.name
                      .split(" ")
                      .map((n: string) => n[0])
                      .join("")}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{client.name}</p>
                    <p className="text-xs text-muted-foreground">{client.service}</p>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {client.time || client.barber || client.completedAt}
                  </div>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </div>
              ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-3 gap-4">
      {columns.map((column) => (
        <div
          key={column.id}
          className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.02] via-transparent to-emerald-500/[0.02]" />
          <div
            className="absolute inset-0 opacity-[0.015]"
            style={{
              backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
              backgroundSize: "24px 24px",
            }}
          />

          <div className="relative z-10">
            {/* Column Header */}
            <div className="p-4 border-b border-border/40">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className={cn(
                      "w-2.5 h-2.5 rounded-full",
                      column.id === "waiting" && "bg-amber-500",
                      column.id === "in-progress" && "bg-blue-500 animate-pulse",
                      column.id === "completed" && "bg-emerald-500",
                    )}
                  />
                  <h3 className="text-sm font-semibold text-foreground">{column.title}</h3>
                  <span className="px-2 py-0.5 text-[10px] font-semibold bg-muted rounded-full">{column.count}</span>
                </div>
                <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                  <MoreVertical className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>

            {/* Column Content */}
            <div className="p-3 space-y-3 max-h-[500px] overflow-y-auto">
              {column.clients.map((client: any) => (
                <div
                  key={client.id}
                  className={cn(
                    "group relative overflow-hidden rounded-xl border p-3 transition-all duration-300 hover:shadow-lg cursor-pointer",
                    column.id === "waiting" &&
                      "border-amber-500/20 bg-gradient-to-br from-amber-500/5 to-transparent hover:border-amber-500/40",
                    column.id === "in-progress" &&
                      "border-blue-500/20 bg-gradient-to-br from-blue-500/5 to-transparent hover:border-blue-500/40",
                    column.id === "completed" &&
                      "border-emerald-500/20 bg-gradient-to-br from-emerald-500/5 to-transparent hover:border-emerald-500/40",
                    client.priority === "vip" && "ring-1 ring-amber-400/50",
                  )}
                >
                  {/* Priority badge */}
                  {client.priority === "vip" && (
                    <div className="absolute top-2 right-2 px-1.5 py-0.5 text-[9px] font-bold bg-gradient-to-r from-amber-400 to-amber-600 text-white rounded-full">
                      VIP
                    </div>
                  )}
                  {client.priority === "new" && (
                    <div className="absolute top-2 right-2 px-1.5 py-0.5 text-[9px] font-bold bg-gradient-to-r from-emerald-400 to-emerald-600 text-white rounded-full">
                      NEW
                    </div>
                  )}

                  <div className="flex items-start gap-3">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white text-xs font-bold shadow-lg shadow-emerald-500/20">
                        {client.name
                          .split(" ")
                          .map((n: string) => n[0])
                          .join("")}
                      </div>
                      {column.id === "waiting" && client.position && (
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-card border border-border flex items-center justify-center text-[10px] font-bold">
                          #{client.position}
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-foreground truncate">{client.name}</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                        <Scissors className="w-3 h-3" />
                        {client.service}
                      </p>

                      {column.id === "waiting" && (
                        <div className="flex items-center gap-3 mt-2">
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {client.time} wait
                          </span>
                        </div>
                      )}

                      {column.id === "in-progress" && (
                        <div className="mt-2 space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-muted-foreground">by {client.barber}</span>
                            <span className="font-semibold text-blue-600">{client.progress}%</span>
                          </div>
                          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full transition-all duration-500"
                              style={{ width: `${client.progress}%` }}
                            />
                          </div>
                        </div>
                      )}

                      {column.id === "completed" && (
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-xs text-muted-foreground">by {client.barber}</span>
                          <span className="text-[10px] text-muted-foreground">{client.completedAt}</span>
                          <div className="flex items-center gap-0.5 ml-auto">
                            {[...Array(client.rating)].map((_, i) => (
                              <div key={i} className="w-3 h-3 text-amber-400">
                                ★
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Action buttons on hover */}
                  {column.id === "waiting" && (
                    <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border/30 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button size="sm" variant="outline" className="h-7 text-[10px] flex-1 bg-transparent">
                        <Phone className="w-3 h-3 mr-1" />
                        Call
                      </Button>
                      <Button
                        size="sm"
                        className="h-7 text-[10px] flex-1 bg-emerald-500 hover:bg-emerald-600 text-white"
                      >
                        <Play className="w-3 h-3 mr-1" />
                        Start
                      </Button>
                    </div>
                  )}

                  {column.id === "in-progress" && (
                    <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border/30 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button size="sm" variant="outline" className="h-7 text-[10px] flex-1 bg-transparent">
                        <Pause className="w-3 h-3 mr-1" />
                        Pause
                      </Button>
                      <Button
                        size="sm"
                        className="h-7 text-[10px] flex-1 bg-emerald-500 hover:bg-emerald-600 text-white"
                      >
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Complete
                      </Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div
            className={cn(
              "absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent to-transparent",
              column.id === "waiting" && "via-amber-500/40",
              column.id === "in-progress" && "via-blue-500/40",
              column.id === "completed" && "via-emerald-500/40",
            )}
          />
        </div>
      ))}
    </div>
  )
}
