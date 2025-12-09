"use client"

import { CreditCard, Plus, Check, Smartphone, Building, Link2, Settings, ArrowUpRight, Shield, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const paymentGateways = [
  { name: "Stripe", icon: CreditCard, status: "connected", volume: "$42.8K", color: "purple" },
  { name: "Square", icon: Building, status: "connected", volume: "$5.2K", color: "blue" },
  { name: "Apple Pay", icon: Smartphone, status: "active", volume: "$4.2K", color: "emerald" },
]

const recentRefunds = [
  { client: "Thomas Miller", amount: 35, reason: "Service not satisfied", date: "Dec 5" },
  { client: "Sarah Johnson", amount: 50, reason: "Appointment cancelled", date: "Dec 3" },
  { client: "Kevin White", amount: 75, reason: "Double charge", date: "Dec 1" },
]

const securityFeatures = [
  { name: "PCI Compliance", status: "Active", icon: Shield },
  { name: "Fraud Detection", status: "Enabled", icon: Zap },
  { name: "3D Secure", status: "Active", icon: Check },
]

export function PaymentsSidebar() {
  return (
    <div className="space-y-4">
      {/* Payment Gateways */}
      <div className="relative overflow-hidden rounded-xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl p-4">
        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-emerald-500/10 to-transparent rounded-full blur-2xl" />

        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
            backgroundSize: "20px 20px",
          }}
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-emerald-500/20 to-emerald-600/10">
                <Link2 className="w-3.5 h-3.5 text-emerald-500" />
              </div>
              <h4 className="text-sm font-semibold text-foreground">Payment Gateways</h4>
            </div>
            <Button variant="ghost" size="sm" className="h-7 w-7 p-0 hover:bg-emerald-500/10 hover:text-emerald-500">
              <Plus className="w-3.5 h-3.5" />
            </Button>
          </div>

          <div className="space-y-2">
            {paymentGateways.map((gateway) => (
              <div
                key={gateway.name}
                className="flex items-center justify-between p-3 rounded-xl bg-muted/20 hover:bg-muted/40 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "p-2 rounded-lg",
                      gateway.color === "purple"
                        ? "bg-purple-500/20"
                        : gateway.color === "blue"
                          ? "bg-blue-500/20"
                          : "bg-emerald-500/20",
                    )}
                  >
                    <gateway.icon
                      className={cn(
                        "w-4 h-4",
                        gateway.color === "purple"
                          ? "text-purple-500"
                          : gateway.color === "blue"
                            ? "text-blue-500"
                            : "text-emerald-500",
                      )}
                    />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-foreground">{gateway.name}</p>
                    <p className="text-[10px] text-muted-foreground">{gateway.volume} this month</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="flex items-center gap-1 text-[10px] font-medium text-emerald-500">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    {gateway.status}
                  </span>
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                    <Settings className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <Button
            variant="outline"
            size="sm"
            className="w-full mt-3 h-8 text-xs border-dashed border-border/50 hover:border-emerald-500/50 hover:bg-emerald-500/5 bg-transparent"
          >
            <Plus className="w-3 h-3 mr-1.5" />
            Add Gateway
          </Button>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
      </div>

      {/* Security Status */}
      <div className="relative overflow-hidden rounded-xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl p-4">
        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-emerald-500/10 to-transparent rounded-full blur-2xl" />

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-emerald-500/20 to-emerald-600/10">
              <Shield className="w-3.5 h-3.5 text-emerald-500" />
            </div>
            <h4 className="text-sm font-semibold text-foreground">Security Status</h4>
          </div>

          <div className="space-y-2">
            {securityFeatures.map((feature) => (
              <div
                key={feature.name}
                className="flex items-center justify-between p-2 rounded-lg bg-emerald-500/5 border border-emerald-500/20"
              >
                <div className="flex items-center gap-2">
                  <feature.icon className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-xs font-medium text-foreground">{feature.name}</span>
                </div>
                <span className="text-[10px] font-semibold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                  {feature.status}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-3 p-3 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 border border-emerald-500/20">
            <div className="flex items-center gap-2 mb-1">
              <Check className="w-4 h-4 text-emerald-500" />
              <span className="text-xs font-semibold text-emerald-500">All Systems Secure</span>
            </div>
            <p className="text-[10px] text-muted-foreground">Last security audit: Dec 1, 2025</p>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
      </div>

      {/* Recent Refunds */}
      <div className="relative overflow-hidden rounded-xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl p-4">
        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-orange-500/10 to-transparent rounded-full blur-2xl" />

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-orange-500/20 to-orange-600/10">
                <CreditCard className="w-3.5 h-3.5 text-orange-500" />
              </div>
              <h4 className="text-sm font-semibold text-foreground">Recent Refunds</h4>
            </div>
            <span className="text-[10px] font-semibold text-orange-500 bg-orange-500/10 px-2 py-0.5 rounded-full">
              3 this week
            </span>
          </div>

          <div className="space-y-2">
            {recentRefunds.map((refund, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-2 rounded-lg bg-muted/20 hover:bg-muted/40 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-500 text-[10px] font-bold">
                    {refund.client
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="text-xs font-medium text-foreground">{refund.client}</p>
                    <p className="text-[10px] text-muted-foreground">{refund.reason}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-orange-500">-${refund.amount}</p>
                  <p className="text-[10px] text-muted-foreground">{refund.date}</p>
                </div>
              </div>
            ))}
          </div>

          <Button
            variant="ghost"
            size="sm"
            className="w-full mt-3 h-8 text-xs text-muted-foreground hover:text-foreground"
          >
            View All Refunds
            <ArrowUpRight className="w-3 h-3 ml-1" />
          </Button>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-orange-500/40 to-transparent" />
      </div>
    </div>
  )
}
