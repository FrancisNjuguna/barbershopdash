"use client"

import { Scissors, Clock, DollarSign, TrendingUp, Edit2, Trash2, MoreVertical, Star } from "lucide-react"
import { Button } from "@/components/ui/button"

const services = [
  {
    id: "1",
    name: "Classic Fade",
    category: "haircuts",
    price: "$35",
    duration: "30m",
    bookings: 847,
    rating: 4.9,
    icon: Scissors,
    color: "from-emerald-400 to-emerald-600",
  },
  {
    id: "2",
    name: "Premium Cut & Style",
    category: "haircuts",
    price: "$55",
    duration: "45m",
    bookings: 623,
    rating: 4.8,
    icon: Scissors,
    color: "from-blue-400 to-blue-600",
  },
  {
    id: "3",
    name: "Beard Trim",
    category: "grooming",
    price: "$25",
    duration: "20m",
    bookings: 534,
    rating: 4.9,
    icon: Star,
    color: "from-orange-400 to-orange-600",
  },
  {
    id: "4",
    name: "Hot Towel Shave",
    category: "grooming",
    price: "$45",
    duration: "40m",
    bookings: 412,
    rating: 5.0,
    icon: Star,
    color: "from-red-400 to-red-600",
  },
  {
    id: "5",
    name: "Hair Color",
    category: "styling",
    price: "$75",
    duration: "90m",
    bookings: 289,
    rating: 4.7,
    icon: Scissors,
    color: "from-purple-400 to-purple-600",
  },
  {
    id: "6",
    name: "Scalp Treatment",
    category: "grooming",
    price: "$40",
    duration: "30m",
    bookings: 267,
    rating: 4.8,
    icon: Star,
    color: "from-teal-400 to-teal-600",
  },
]

interface ServicesGridProps {
  categoryFilter: string
  selectedService: string | null
  onSelectService: (id: string) => void
}

export function ServicesGrid({ categoryFilter, selectedService, onSelectService }: ServicesGridProps) {
  const filteredServices = categoryFilter === "all" ? services : services.filter((s) => s.category === categoryFilter)

  return (
    <div className="grid grid-cols-2 gap-4">
      {filteredServices.map((service) => {
        const Icon = service.icon
        const isSelected = selectedService === service.id

        return (
          <div
            key={service.id}
            onClick={() => onSelectService(service.id)}
            className={`group relative overflow-hidden rounded-2xl border border-border/30 bg-gradient-to-br from-card/90 via-card/80 to-card/70 backdrop-blur-xl transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/10 cursor-pointer ${
              isSelected ? "ring-2 ring-emerald-500 ring-offset-2 ring-offset-background" : ""
            }`}
          >
            {/* Background effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5" />
            <div
              className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${service.color} opacity-10 rounded-full blur-3xl`}
            />

            {/* Grid pattern */}
            <div
              className="absolute inset-0 opacity-[0.02]"
              style={{
                backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
                backgroundSize: "20px 20px",
              }}
            />

            <div className="relative z-10 p-5">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center shadow-lg`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-foreground tracking-tight">{service.name}</h3>
                    <div className="flex items-center gap-1 mt-0.5">
                      <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                      <span className="text-xs font-semibold text-foreground">{service.rating}</span>
                      <span className="text-xs text-muted-foreground">({service.bookings})</span>
                    </div>
                  </div>
                </div>
                <Button size="sm" variant="ghost" className="h-8 w-8 p-0 hover:bg-white/10">
                  <MoreVertical className="w-3.5 h-3.5" />
                </Button>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="p-3 rounded-lg bg-gradient-to-br from-white/40 via-white/20 to-white/10 backdrop-blur-sm">
                  <div className="flex items-center gap-1.5 mb-1">
                    <DollarSign className="w-3 h-3 text-emerald-600" />
                    <span className="text-[10px] font-medium text-muted-foreground">Price</span>
                  </div>
                  <p className="text-base font-bold text-foreground">{service.price}</p>
                </div>
                <div className="p-3 rounded-lg bg-gradient-to-br from-white/40 via-white/20 to-white/10 backdrop-blur-sm">
                  <div className="flex items-center gap-1.5 mb-1">
                    <Clock className="w-3 h-3 text-blue-600" />
                    <span className="text-[10px] font-medium text-muted-foreground">Duration</span>
                  </div>
                  <p className="text-base font-bold text-foreground">{service.duration}</p>
                </div>
                <div className="p-3 rounded-lg bg-gradient-to-br from-white/40 via-white/20 to-white/10 backdrop-blur-sm">
                  <div className="flex items-center gap-1.5 mb-1">
                    <TrendingUp className="w-3 h-3 text-purple-600" />
                    <span className="text-[10px] font-medium text-muted-foreground">Bookings</span>
                  </div>
                  <p className="text-base font-bold text-foreground">{service.bookings}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <Button
                  className={`flex-1 bg-gradient-to-r ${service.color} hover:opacity-90 text-white shadow-lg font-semibold h-9 text-xs`}
                >
                  <Edit2 className="w-3 h-3 mr-1.5" />
                  Edit Service
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-9 w-9 p-0 border-red-500/30 hover:bg-red-500/10 hover:text-red-500 bg-transparent"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>

            {/* Bottom accent */}
            <div
              className={`absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent`}
            />
          </div>
        )
      })}
    </div>
  )
}
