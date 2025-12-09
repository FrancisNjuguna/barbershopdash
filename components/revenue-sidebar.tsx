"use client"

import { Target, TrendingUp, Calendar, DollarSign, Users, ArrowUpRight, Clock, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"

const goals = [
  { name: "Monthly Revenue", current: 48294, target: 55000, icon: DollarSign },
  { name: "New Clients", current: 42, target: 50, icon: Users },
  { name: "Avg Transaction", current: 67.5, target: 75, icon: TrendingUp },
]

const upcomingPayments = [
  { name: "Rent", amount: 3500, due: "Dec 15", status: "upcoming" },
  { name: "Supplies Order", amount: 1200, due: "Dec 18", status: "upcoming" },
  { name: "Staff Payroll", amount: 8500, due: "Dec 20", status: "scheduled" },
  { name: "Insurance", amount: 650, due: "Dec 25", status: "scheduled" },
]

const recentTransactions = [
  { client: "James Wilson", service: "Premium Package", amount: 100, time: "2 min ago" },
  { client: "Michael Brown", service: "Haircut + Beard", amount: 75, time: "15 min ago" },
  { client: "David Lee", service: "Classic Haircut", amount: 50, time: "32 min ago" },
  { client: "Robert Chen", service: "Hot Towel Shave", amount: 40, time: "1 hr ago" },
]

export function RevenueSidebar() {
  return (
    <div className="space-y-4">
      {/* Revenue Goals */}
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
          <div className="flex items-center gap-2 mb-4">
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-emerald-500/20 to-emerald-600/10">
              <Target className="w-3.5 h-3.5 text-emerald-500" />
            </div>
            <h4 className="text-sm font-semibold text-foreground">Monthly Goals</h4>
          </div>

          <div className="space-y-4">
            {goals.map((goal) => {
              const percentage = (goal.current / goal.target) * 100
              return (
                <div key={goal.name}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <goal.icon className="w-3.5 h-3.5 text-muted-foreground" />
                      <span className="text-xs font-medium text-foreground">{goal.name}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {typeof goal.current === "number" && goal.current > 100
                        ? `$${(goal.current / 1000).toFixed(1)}k`
                        : goal.current}{" "}
                      /{" "}
                      {typeof goal.target === "number" && goal.target > 100
                        ? `$${(goal.target / 1000).toFixed(0)}k`
                        : goal.target}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-muted/50 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-500 transition-all duration-500"
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-emerald-500 font-medium mt-1">{percentage.toFixed(0)}% achieved</p>
                </div>
              )
            })}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
      </div>

      {/* Live Transactions */}
      <div className="relative overflow-hidden rounded-xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl p-4">
        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-emerald-500/10 to-transparent rounded-full blur-2xl" />

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-emerald-500/20 to-emerald-600/10">
                <Zap className="w-3.5 h-3.5 text-emerald-500" />
              </div>
              <h4 className="text-sm font-semibold text-foreground">Live Transactions</h4>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] text-emerald-500 font-medium">Live</span>
            </div>
          </div>

          <div className="space-y-2">
            {recentTransactions.map((tx, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-2 rounded-lg bg-muted/20 hover:bg-muted/40 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white text-[10px] font-bold">
                  {tx.client
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-foreground truncate">{tx.client}</p>
                  <p className="text-[10px] text-muted-foreground truncate">{tx.service}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-emerald-500">+${tx.amount}</p>
                  <p className="text-[10px] text-muted-foreground">{tx.time}</p>
                </div>
              </div>
            ))}
          </div>

          <Button
            variant="ghost"
            size="sm"
            className="w-full mt-3 h-8 text-xs text-emerald-500 hover:text-emerald-400 hover:bg-emerald-500/10"
          >
            View All Transactions
            <ArrowUpRight className="w-3 h-3 ml-1" />
          </Button>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
      </div>

      {/* Upcoming Payments */}
      <div className="relative overflow-hidden rounded-xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl p-4">
        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-orange-500/10 to-transparent rounded-full blur-2xl" />

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-orange-500/20 to-orange-600/10">
              <Calendar className="w-3.5 h-3.5 text-orange-500" />
            </div>
            <h4 className="text-sm font-semibold text-foreground">Upcoming Expenses</h4>
          </div>

          <div className="space-y-2">
            {upcomingPayments.map((payment, i) => (
              <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-muted/20">
                <div className="flex items-center gap-2">
                  <Clock className="w-3 h-3 text-muted-foreground" />
                  <div>
                    <p className="text-xs font-medium text-foreground">{payment.name}</p>
                    <p className="text-[10px] text-muted-foreground">Due {payment.due}</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-orange-500">-${payment.amount.toLocaleString()}</span>
              </div>
            ))}
          </div>

          <div className="mt-3 p-3 rounded-lg bg-orange-500/10 border border-orange-500/20">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Total Due This Month</span>
              <span className="text-sm font-bold text-orange-500">$13,850</span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-orange-500/40 to-transparent" />
      </div>
    </div>
  )
}
