"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Eye, Receipt, CreditCard, Banknote, Smartphone, CheckCircle2, XCircle, Clock } from "lucide-react"
import type { Transaction } from "./sales-management-content"
import { cn } from "@/lib/utils"

interface SalesListProps {
  transactions: Transaction[]
  onViewDetails: (transaction: Transaction) => void
}

const statusConfig = {
  completed: {
    label: "Completed",
    icon: CheckCircle2,
    className: "bg-emerald-500/15 text-emerald-500 border-emerald-500/30",
  },
  refunded: {
    label: "Refunded",
    icon: XCircle,
    className: "bg-red-500/15 text-red-500 border-red-500/30",
  },
  pending: {
    label: "Pending",
    icon: Clock,
    className: "bg-amber-500/15 text-amber-500 border-amber-500/30",
  },
}

const paymentMethodIcons = {
  cash: Banknote,
  card: CreditCard,
  digital: Smartphone,
}

export function SalesList({ transactions, onViewDetails }: SalesListProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit" })
  }

  return (
    <div className="space-y-3">
      {transactions.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground">No transactions found.</p>
        </Card>
      ) : (
        transactions.map((transaction) => {
          const status = statusConfig[transaction.status]
          const StatusIcon = status.icon
          const PaymentIcon = paymentMethodIcons[transaction.paymentMethod]

          return (
            <Card
              key={transaction.id}
              className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 shadow-xl shadow-black/5 hover:shadow-2xl hover:shadow-purple-500/5 transition-all duration-300 cursor-pointer"
              onClick={() => onViewDetails(transaction)}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/[0.03] via-transparent to-purple-500/[0.02]" />

              <CardContent className="relative z-10 p-5">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-500/5 flex items-center justify-center">
                        <Receipt className="w-6 h-6 text-purple-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base font-bold text-foreground">{transaction.transactionNumber}</h3>
                        <p className="text-sm text-muted-foreground">{transaction.customerName}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 mb-3">
                      <Badge variant="outline" className={cn("text-xs font-semibold px-2 py-0.5 border", status.className)}>
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {status.label}
                      </Badge>
                      <Badge variant="outline" className="text-xs bg-muted/30 text-muted-foreground border-border/30">
                        <PaymentIcon className="w-3 h-3 mr-1" />
                        {transaction.paymentMethod}
                      </Badge>
                      {transaction.barberName && (
                        <Badge variant="outline" className="text-xs bg-muted/30 text-muted-foreground border-border/30">
                          {transaction.barberName}
                        </Badge>
                      )}
                    </div>

                    <div className="grid grid-cols-3 gap-3 mb-3 p-3 rounded-lg bg-muted/30">
                      <div>
                        <p className="text-xs text-muted-foreground mb-0.5">Items</p>
                        <p className="text-sm font-bold text-foreground">{transaction.items.length}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-0.5">Subtotal</p>
                        <p className="text-sm font-bold text-foreground">${transaction.subtotal.toFixed(2)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-0.5">Total</p>
                        <p className="text-sm font-bold text-emerald-500">${transaction.total.toFixed(2)}</p>
                      </div>
                    </div>

                    <p className="text-xs text-muted-foreground">{formatDate(transaction.createdAt)}</p>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onViewDetails(transaction)
                    }}
                    className="ml-4 p-2 rounded-lg bg-purple-500/10 text-purple-600 hover:bg-purple-500/20 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </CardContent>

              <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
            </Card>
          )
        })
      )}
    </div>
  )
}
