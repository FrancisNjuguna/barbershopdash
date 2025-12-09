"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, AlertTriangle } from "lucide-react"

const inventoryItems = [
  { name: "Pomade - Matte", stock: 12, max: 50, status: "low", reorder: true },
  { name: "Blade Cartridges", stock: 8, max: 100, status: "critical", reorder: true },
  { name: "Aftershave Balm", stock: 28, max: 40, status: "good", reorder: false },
  { name: "Hair Clay", stock: 15, max: 30, status: "medium", reorder: false },
  { name: "Beard Oil", stock: 5, max: 25, status: "critical", reorder: true },
]

export function InventoryStatus() {
  return (
    <Card className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 h-full shadow-xl shadow-black/5">
      {/* Premium background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.03] via-transparent to-emerald-500/[0.02]" />

      <CardHeader className="relative z-10 flex flex-row items-center justify-between pb-3 pt-5 px-5">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-lg shadow-emerald-500/25">
            <Package className="w-4 h-4 text-white" />
          </div>
          <CardTitle className="text-base font-bold tracking-tight">Inventory</CardTitle>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-xs text-red-500 font-bold">
          <AlertTriangle className="w-3 h-3" />3 low
        </div>
      </CardHeader>
      <CardContent className="relative z-10 px-5 pb-5">
        <div className="space-y-3">
          {inventoryItems.map((item) => (
            <div key={item.name} className="space-y-2 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-all">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold truncate">{item.name}</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">
                    {item.stock}/{item.max}
                  </span>
                  {item.reorder && (
                    <span className="text-[9px] px-2 py-0.5 rounded-full bg-red-500/15 text-red-500 font-bold border border-red-500/20">
                      Reorder
                    </span>
                  )}
                </div>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    item.status === "critical"
                      ? "bg-gradient-to-r from-red-400 to-red-600"
                      : item.status === "low"
                        ? "bg-gradient-to-r from-amber-400 to-amber-600"
                        : "bg-gradient-to-r from-green-400 to-green-600"
                  }`}
                  style={{ width: `${(item.stock / item.max) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <button className="w-full mt-4 pt-4 border-t border-border/30 text-xs font-bold text-emerald-500 hover:text-emerald-400 transition-colors">
          View Full Inventory →
        </button>
      </CardContent>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
    </Card>
  )
}
