"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Receipt, Download, Printer } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Transaction } from "./sales-management-content"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface TransactionDetailsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  transaction: Transaction
}

const statusConfig = {
  completed: {
    label: "Completed",
    className: "bg-emerald-500/15 text-emerald-500 border-emerald-500/30",
  },
  refunded: {
    label: "Refunded",
    className: "bg-red-500/15 text-red-500 border-red-500/30",
  },
  pending: {
    label: "Pending",
    className: "bg-amber-500/15 text-amber-500 border-amber-500/30",
  },
}

export function TransactionDetailsDialog({ open, onOpenChange, transaction }: TransactionDetailsDialogProps) {
  const status = statusConfig[transaction.status]

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/25">
              <Receipt className="w-5 h-5 text-white" />
            </div>
            <div>
              <DialogTitle className="text-xl font-bold">Transaction Details</DialogTitle>
              <DialogDescription>{transaction.transactionNumber}</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          {/* Header Info */}
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-4">
                <p className="text-xs text-muted-foreground mb-1">Customer</p>
                <p className="text-sm font-bold text-foreground">{transaction.customerName}</p>
                {transaction.customerEmail && (
                  <p className="text-xs text-muted-foreground mt-1">{transaction.customerEmail}</p>
                )}
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <p className="text-xs text-muted-foreground mb-1">Status</p>
                <Badge variant="outline" className={cn("text-xs font-semibold px-2 py-0.5 border", status.className)}>
                  {status.label}
                </Badge>
                {transaction.barberName && (
                  <>
                    <p className="text-xs text-muted-foreground mt-2 mb-1">Barber</p>
                    <p className="text-sm font-semibold text-foreground">{transaction.barberName}</p>
                  </>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Items */}
          <Card>
            <CardContent className="p-4">
              <h3 className="text-sm font-bold mb-3">Items</h3>
              <div className="space-y-2">
                {transaction.items.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-muted/30">
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-foreground">{item.productName}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.quantity} × ${item.price.toFixed(2)}
                      </p>
                    </div>
                    <p className="text-sm font-bold text-foreground">${item.subtotal.toFixed(2)}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Totals */}
          <Card>
            <CardContent className="p-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Subtotal</span>
                  <span className="text-sm font-semibold text-foreground">${transaction.subtotal.toFixed(2)}</span>
                </div>
                {transaction.discount > 0 && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Discount</span>
                    <span className="text-sm font-semibold text-red-500">-${transaction.discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Tax</span>
                  <span className="text-sm font-semibold text-foreground">${transaction.tax.toFixed(2)}</span>
                </div>
                <div className="border-t border-border pt-2 mt-2">
                  <div className="flex items-center justify-between">
                    <span className="text-base font-bold text-foreground">Total</span>
                    <span className="text-lg font-bold text-emerald-500">${transaction.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Info */}
          <Card>
            <CardContent className="p-4">
              <h3 className="text-sm font-bold mb-3">Payment Information</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Payment Method</span>
                  <Badge variant="outline" className="text-xs bg-muted/30 text-muted-foreground border-border/30">
                    {transaction.paymentMethod}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Date & Time</span>
                  <span className="text-sm font-semibold text-foreground">{formatDate(transaction.createdAt)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Notes */}
          {transaction.notes && (
            <Card>
              <CardContent className="p-4">
                <h3 className="text-sm font-bold mb-2">Notes</h3>
                <p className="text-sm text-muted-foreground">{transaction.notes}</p>
              </CardContent>
            </Card>
          )}

          {/* Actions */}
          <div className="flex items-center gap-2 pt-4">
            <Button variant="outline" className="flex-1">
              <Download className="w-4 h-4 mr-2" />
              Download Receipt
            </Button>
            <Button variant="outline" className="flex-1">
              <Printer className="w-4 h-4 mr-2" />
              Print Receipt
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
