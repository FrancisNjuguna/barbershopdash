"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  CreditCard,
  Banknote,
  Smartphone,
  TrendingUp,
  Wallet,
  DollarSign,
  ArrowUpRight,
  Clock,
  CheckCircle2,
} from "lucide-react"

const transactions = [
  {
    client: "Michael Johnson",
    amount: "$53",
    method: "card",
    time: "9:45 AM",
    service: "Fade + Beard",
    tip: "$8",
    status: "completed",
  },
  {
    client: "David Williams",
    amount: "$35",
    method: "cash",
    time: "10:30 AM",
    service: "Classic Cut",
    tip: "$5",
    status: "completed",
  },
  {
    client: "Chris Brown",
    amount: "$25",
    method: "apple",
    time: "11:15 AM",
    service: "Buzz Cut",
    tip: "-",
    status: "completed",
  },
  {
    client: "Tyler Smith",
    amount: "$68",
    method: "card",
    time: "12:00 PM",
    service: "Fade + Design",
    tip: "$12",
    status: "completed",
  },
  {
    client: "Kevin Davis",
    amount: "$42",
    method: "cash",
    time: "1:30 PM",
    service: "Beard Trim",
    tip: "$6",
    status: "completed",
  },
  {
    client: "Jason Miller",
    amount: "$55",
    method: "card",
    time: "2:15 PM",
    service: "Full Service",
    tip: "$10",
    status: "completed",
  },
]

const methodIcons = {
  card: CreditCard,
  cash: Banknote,
  apple: Smartphone,
}

const methodColors = {
  card: "from-blue-500 to-blue-600",
  cash: "from-emerald-500 to-emerald-600",
  apple: "from-slate-500 to-slate-600",
}

export function RecentTransactions() {
  const totalRevenue = transactions.reduce((sum, tx) => sum + parseInt(tx.amount.replace("$", "")), 0)
  const totalTips = transactions
    .filter((tx) => tx.tip !== "-")
    .reduce((sum, tx) => sum + parseInt(tx.tip.replace("$", "")), 0)
  const cardCount = transactions.filter((tx) => tx.method === "card").length
  const cashCount = transactions.filter((tx) => tx.method === "cash").length

  return (
    <Card className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 h-full shadow-2xl shadow-black/10">
      {/* Premium background layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.04] via-transparent to-emerald-500/[0.02]" />
      <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-emerald-500/12 via-emerald-500/6 to-transparent rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl animate-pulse" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-emerald-500/6 to-transparent rounded-full translate-y-1/2 -translate-x-1/4 blur-2xl" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }}
      />

      <CardHeader className="relative z-10 pb-4 pt-6 px-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-lg shadow-emerald-500/30">
              <Wallet className="w-5 h-5 text-white" />
            </div>
            <div>
              <CardTitle className="text-xl font-bold tracking-tight">Recent Transactions</CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">Today's payment activity</p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="group relative overflow-hidden rounded-lg border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 via-emerald-500/5 to-transparent p-2.5 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-1">
              <DollarSign className="w-3.5 h-3.5 text-emerald-500" />
            </div>
            <div className="text-base font-bold text-foreground">${totalRevenue}</div>
            <div className="text-[9px] text-muted-foreground mt-0.5">Revenue</div>
          </div>

          <div className="group relative overflow-hidden rounded-lg border border-border/30 bg-gradient-to-br from-white/40 via-white/20 to-transparent p-2.5 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-1">
              <TrendingUp className="w-3.5 h-3.5 text-foreground/60" />
            </div>
            <div className="text-base font-bold text-foreground">${totalTips}</div>
            <div className="text-[9px] text-muted-foreground mt-0.5">Tips</div>
          </div>

          <div className="group relative overflow-hidden rounded-lg border border-border/30 bg-gradient-to-br from-white/40 via-white/20 to-transparent p-2.5 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-foreground/60" />
            </div>
            <div className="text-base font-bold text-foreground">{transactions.length}</div>
            <div className="text-[9px] text-muted-foreground mt-0.5">Transactions</div>
          </div>
        </div>

        {/* Payment Method Breakdown */}
        <div className="flex items-center gap-2 p-2 rounded-lg bg-muted/30 border border-border/30">
          <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-blue-500/10 border border-blue-500/20">
            <CreditCard className="w-3 h-3 text-blue-500" />
            <span className="text-[10px] font-semibold text-blue-600">{cardCount}</span>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-emerald-500/10 border border-emerald-500/20">
            <Banknote className="w-3 h-3 text-emerald-500" />
            <span className="text-[10px] font-semibold text-emerald-600">{cashCount}</span>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-slate-500/10 border border-slate-500/20">
            <Smartphone className="w-3 h-3 text-slate-500" />
            <span className="text-[10px] font-semibold text-slate-600">
              {transactions.length - cardCount - cashCount}
            </span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="relative z-10 px-6 pb-6">
        <div className="space-y-2">
          {transactions.map((tx, index) => {
            const MethodIcon = methodIcons[tx.method as keyof typeof methodIcons]
            const methodColor = methodColors[tx.method as keyof typeof methodColors]
            return (
              <div
                key={index}
                className="group/item flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-white/40 via-white/20 to-transparent border border-border/30 hover:border-emerald-500/30 hover:bg-emerald-500/5 transition-all duration-200"
              >
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 flex items-center justify-center text-[11px] font-bold border-2 border-emerald-500/20 shadow-sm">
                    {tx.client
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 border-2 border-background flex items-center justify-center shadow-sm">
                    <CheckCircle2 className="w-2 h-2 text-white" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="text-sm font-bold text-foreground truncate">{tx.client}</p>
                    <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-green-500/10 text-green-600 font-semibold border border-green-500/20">
                      Paid
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="text-xs text-muted-foreground">{tx.service}</p>
                    <span className="text-[10px] text-muted-foreground">•</span>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-muted-foreground" />
                      <span className="text-[10px] text-muted-foreground">{tx.time}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`p-2 rounded-lg bg-gradient-to-br ${methodColor} shadow-sm`}>
                    <MethodIcon className="w-3.5 h-3.5 text-white" />
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-foreground">{tx.amount}</div>
                    {tx.tip !== "-" && (
                      <div className="text-[10px] text-emerald-500 font-semibold">+{tx.tip} tip</div>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-4 pt-4 border-t border-border/30">
          <button className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-sm font-semibold text-emerald-600 transition-all hover:scale-105">
            View All Transactions <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </CardContent>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
    </Card>
  )
}
