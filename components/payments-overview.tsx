"use client"

import { CreditCard, Banknote, Smartphone, Gift, Wallet } from "lucide-react"

const paymentMethods = [
  { name: "Credit Card", icon: CreditCard, amount: 28500, transactions: 285, percentage: 59, color: "emerald" },
  { name: "Cash", icon: Banknote, amount: 12400, transactions: 156, percentage: 26, color: "blue" },
  { name: "Apple Pay", icon: Smartphone, amount: 4200, transactions: 68, percentage: 9, color: "purple" },
  { name: "Gift Card", icon: Gift, amount: 2100, transactions: 42, percentage: 4, color: "orange" },
  { name: "Store Credit", icon: Wallet, amount: 1094, transactions: 18, percentage: 2, color: "cyan" },
]

const colorMap: Record<string, { bg: string; bar: string; text: string }> = {
  emerald: {
    bg: "from-emerald-500/20 to-emerald-600/10",
    bar: "from-emerald-400 to-emerald-500",
    text: "text-emerald-500",
  },
  blue: { bg: "from-blue-500/20 to-blue-600/10", bar: "from-blue-400 to-blue-500", text: "text-blue-500" },
  purple: { bg: "from-purple-500/20 to-purple-600/10", bar: "from-purple-400 to-purple-500", text: "text-purple-500" },
  orange: { bg: "from-orange-500/20 to-orange-600/10", bar: "from-orange-400 to-orange-500", text: "text-orange-500" },
  cyan: { bg: "from-cyan-500/20 to-cyan-600/10", bar: "from-cyan-400 to-cyan-500", text: "text-cyan-500" },
}

export function PaymentsOverview() {
  return (
    <div className="grid grid-cols-5 gap-4">
      {paymentMethods.map((method) => {
        const colors = colorMap[method.color]
        return (
          <div
            key={method.name}
            className="group relative overflow-hidden rounded-xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl p-4 hover:border-emerald-500/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5"
          >
            <div
              className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl ${colors.bg} rounded-full blur-2xl opacity-60 group-hover:opacity-100 transition-opacity`}
            />

            <div
              className="absolute inset-0 opacity-[0.015]"
              style={{
                backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
                backgroundSize: "16px 16px",
              }}
            />

            <div className="relative z-10">
              <div className={`p-2 rounded-lg bg-gradient-to-br ${colors.bg} w-fit mb-3`}>
                <method.icon className={`w-4 h-4 ${colors.text}`} />
              </div>

              <h4 className="text-xs font-semibold text-foreground mb-1">{method.name}</h4>
              <p className="text-lg font-bold text-foreground">${(method.amount / 1000).toFixed(1)}k</p>
              <p className="text-[10px] text-muted-foreground mb-3">{method.transactions} transactions</p>

              <div className="h-1.5 rounded-full bg-muted/50 overflow-hidden">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${colors.bar}`}
                  style={{ width: `${method.percentage}%` }}
                />
              </div>
              <p className={`text-[10px] font-semibold mt-1 ${colors.text}`}>{method.percentage}%</p>
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/0 to-transparent group-hover:via-emerald-500/40 transition-all duration-300" />
          </div>
        )
      })}
    </div>
  )
}
