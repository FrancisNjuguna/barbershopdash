"use client"

import { Receipt, Search, Filter, DollarSign, TrendingUp, Calendar, CreditCard, Banknote } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { Transaction } from "./sales-management-content"

interface SalesHeaderProps {
  transactions: Transaction[]
  filter: "all" | "completed" | "refunded" | "pending"
  setFilter: (filter: "all" | "completed" | "refunded" | "pending") => void
  dateFilter: "today" | "week" | "month" | "all"
  setDateFilter: (filter: "today" | "week" | "month" | "all") => void
  searchQuery: string
  setSearchQuery: (query: string) => void
}

export function SalesHeader({
  transactions,
  filter,
  setFilter,
  dateFilter,
  setDateFilter,
  searchQuery,
  setSearchQuery,
}: SalesHeaderProps) {
  const stats = {
    total: transactions.length,
    completed: transactions.filter((t) => t.status === "completed").length,
    refunded: transactions.filter((t) => t.status === "refunded").length,
    totalRevenue: transactions.filter((t) => t.status === "completed").reduce((sum, t) => sum + t.total, 0),
    totalTax: transactions.filter((t) => t.status === "completed").reduce((sum, t) => sum + t.tax, 0),
    avgTransaction: transactions.filter((t) => t.status === "completed").length > 0
      ? transactions.filter((t) => t.status === "completed").reduce((sum, t) => sum + t.total, 0) / transactions.filter((t) => t.status === "completed").length
      : 0,
    cardPayments: transactions.filter((t) => t.paymentMethod === "card" && t.status === "completed").length,
    cashPayments: transactions.filter((t) => t.paymentMethod === "cash" && t.status === "completed").length,
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl shadow-2xl shadow-black/5">
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/[0.03] via-transparent to-purple-500/[0.05]" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-purple-500/10 via-purple-500/5 to-transparent rounded-full blur-3xl" />

      <div className="relative z-10 p-6">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-400 via-purple-500 to-purple-600 flex items-center justify-center shadow-xl shadow-purple-500/30">
              <Receipt className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground tracking-tight">Sales & Transactions</h1>
              <p className="text-sm text-muted-foreground mt-0.5">View and manage all sales transactions</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by transaction number or customer name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={filter} onValueChange={(value: any) => setFilter(value)}>
            <SelectTrigger className="w-[180px]">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="refunded">Refunded</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
            </SelectContent>
          </Select>
          <Select value={dateFilter} onValueChange={(value: any) => setDateFilter(value)}>
            <SelectTrigger className="w-[180px]">
              <Calendar className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="all">All Time</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-4 gap-4">
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-purple-500/30 transition-all duration-300">
            <div className="relative z-10">
              <p className="text-xs font-medium text-muted-foreground mb-1">Total Revenue</p>
              <span className="text-2xl font-bold text-foreground tracking-tight">${stats.totalRevenue.toFixed(2)}</span>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-purple-500/30 transition-all duration-300">
            <div className="relative z-10 flex items-center gap-2">
              <Receipt className="w-4 h-4 text-purple-500" />
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Transactions</p>
                <span className="text-2xl font-bold text-foreground tracking-tight">{stats.total}</span>
              </div>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-purple-500/30 transition-all duration-300">
            <div className="relative z-10 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-500" />
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Avg. Transaction</p>
                <span className="text-2xl font-bold text-foreground tracking-tight">${stats.avgTransaction.toFixed(2)}</span>
              </div>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm p-4 hover:border-purple-500/30 transition-all duration-300">
            <div className="relative z-10 flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-amber-500" />
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Tax Collected</p>
                <span className="text-2xl font-bold text-foreground tracking-tight">${stats.totalTax.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4">
          <div className="p-3 rounded-lg bg-muted/30 border border-border/20">
            <div className="flex items-center gap-2 mb-2">
              <CreditCard className="w-4 h-4 text-blue-500" />
              <span className="text-xs font-semibold text-muted-foreground">Card Payments</span>
            </div>
            <span className="text-lg font-bold text-foreground">{stats.cardPayments}</span>
          </div>
          <div className="p-3 rounded-lg bg-muted/30 border border-border/20">
            <div className="flex items-center gap-2 mb-2">
              <Banknote className="w-4 h-4 text-emerald-500" />
              <span className="text-xs font-semibold text-muted-foreground">Cash Payments</span>
            </div>
            <span className="text-lg font-bold text-foreground">{stats.cashPayments}</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />
    </div>
  )
}
