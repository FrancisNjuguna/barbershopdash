"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts"
import { Scissors } from "lucide-react"

const serviceData = [
  { service: "Fade Cut", bookings: 324, revenue: 17208, color: "#10b981" },
  { service: "Beard Trim", bookings: 186, revenue: 5580, color: "#3b82f6" },
  { service: "Hot Towel", bookings: 142, revenue: 5680, color: "#8b5cf6" },
  { service: "Hair Color", bookings: 98, revenue: 5880, color: "#f59e0b" },
  { service: "Kids Cut", bookings: 76, revenue: 2280, color: "#ec4899" },
]

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload
    return (
      <div className="bg-background/95 backdrop-blur-xl border border-border/50 rounded-lg shadow-xl p-3">
        <p className="text-sm font-semibold text-foreground mb-1">{data.service}</p>
        <p className="text-xs text-muted-foreground">
          Bookings: {data.bookings}
        </p>
        <p className="text-xs text-muted-foreground">
          Revenue: ${data.revenue.toLocaleString()}
        </p>
      </div>
    )
  }
  return null
}

export function ServiceDistributionChart() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl">
      <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-white/20" />
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
      />
      <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-orange-500/10 to-transparent rounded-full blur-3xl" />

      <div className="relative z-10 p-5">
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-orange-500/10 to-orange-600/10">
            <Scissors className="w-5 h-5 text-orange-600" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Service Distribution</h3>
            <p className="text-xs text-muted-foreground">Top services by bookings</p>
          </div>
        </div>

        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={serviceData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.3} horizontal={true} vertical={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis dataKey="service" type="category" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} width={100} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="bookings" radius={[0, 8, 8, 0]}>
                {serviceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          {serviceData.slice(0, 4).map((item) => (
            <div key={item.service} className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-medium text-foreground truncate">{item.service}</p>
                <p className="text-[9px] text-muted-foreground">{item.bookings} bookings</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />
    </div>
  )
}
