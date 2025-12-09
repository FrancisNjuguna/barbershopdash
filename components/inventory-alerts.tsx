"use client"

import { AlertTriangle, Package, ArrowRight, Clock, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"

const alerts = [
  { product: "Pomade - Classic Hold", current: 3, minimum: 10, daysLeft: 2, urgent: true },
  { product: "Beard Oil - Premium", current: 5, minimum: 15, daysLeft: 4, urgent: true },
  { product: "Shampoo - Anti-Dandruff", current: 8, minimum: 12, daysLeft: 6, urgent: false },
  { product: "Razor Blades - Pro", current: 12, minimum: 20, daysLeft: 5, urgent: false },
]

export function InventoryAlerts() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-red-500/20 bg-gradient-to-r from-red-500/5 via-card to-card">
      <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-red-500/10 to-transparent" />

      <div className="relative z-10 p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-red-500/10">
              <AlertTriangle className="w-4 h-4 text-red-500" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">Low Stock Alerts</h3>
              <p className="text-xs text-muted-foreground">4 items need reordering</p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="h-8 text-xs border-red-500/30 text-red-600 hover:bg-red-500/10 bg-transparent"
          >
            <RefreshCw className="w-3 h-3 mr-1.5" />
            Auto-Reorder
          </Button>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-1">
          {alerts.map((alert, i) => (
            <div
              key={i}
              className={`flex-shrink-0 flex items-center gap-3 px-4 py-3 rounded-xl border ${
                alert.urgent
                  ? "border-red-500/30 bg-gradient-to-br from-red-500/10 to-red-500/5"
                  : "border-orange-500/30 bg-gradient-to-br from-orange-500/10 to-orange-500/5"
              }`}
            >
              <div className={`p-2 rounded-lg ${alert.urgent ? "bg-red-500/20" : "bg-orange-500/20"}`}>
                <Package className={`w-4 h-4 ${alert.urgent ? "text-red-500" : "text-orange-500"}`} />
              </div>
              <div>
                <p className="text-xs font-semibold text-foreground">{alert.product}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className={`text-xs font-bold ${alert.urgent ? "text-red-500" : "text-orange-500"}`}>
                    {alert.current}/{alert.minimum}
                  </span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" />~{alert.daysLeft}d left
                  </span>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="h-7 w-7 p-0 ml-2 hover:bg-white/10">
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
