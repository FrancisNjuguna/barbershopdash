"use client"

import { useState } from "react"
import {
  Search,
  Filter,
  Download,
  MoreVertical,
  CheckCircle2,
  Clock,
  XCircle,
  AlertCircle,
  ArrowUpRight,
  RefreshCcw,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const statusFilters = [
  { label: "All", value: "all", count: 156 },
  { label: "Completed", value: "completed", count: 128 },
  { label: "Pending", value: "pending", count: 18 },
  { label: "Failed", value: "failed", count: 6 },
  { label: "Refunded", value: "refunded", count: 4 },
]

const transactions = [
  {
    id: "TXN-001",
    client: "James Wilson",
    email: "james@email.com",
    service: "Premium Package",
    amount: 100,
    method: "Credit Card",
    status: "completed",
    date: "Dec 6, 2025",
    time: "2:34 PM",
  },
  {
    id: "TXN-002",
    client: "Michael Brown",
    email: "michael@email.com",
    service: "Haircut + Beard",
    amount: 75,
    method: "Apple Pay",
    status: "completed",
    date: "Dec 6, 2025",
    time: "1:15 PM",
  },
  {
    id: "TXN-003",
    client: "David Lee",
    email: "david@email.com",
    service: "Classic Haircut",
    amount: 50,
    method: "Cash",
    status: "completed",
    date: "Dec 6, 2025",
    time: "11:45 AM",
  },
  {
    id: "TXN-004",
    client: "Robert Chen",
    email: "robert@email.com",
    service: "Hot Towel Shave",
    amount: 40,
    method: "Credit Card",
    status: "pending",
    date: "Dec 6, 2025",
    time: "10:30 AM",
  },
  {
    id: "TXN-005",
    client: "William Davis",
    email: "william@email.com",
    service: "Hair Color",
    amount: 120,
    method: "Credit Card",
    status: "failed",
    date: "Dec 5, 2025",
    time: "4:20 PM",
  },
  {
    id: "TXN-006",
    client: "Thomas Miller",
    email: "thomas@email.com",
    service: "Beard Trim",
    amount: 35,
    method: "Gift Card",
    status: "refunded",
    date: "Dec 5, 2025",
    time: "3:00 PM",
  },
  {
    id: "TXN-007",
    client: "Christopher Garcia",
    email: "chris@email.com",
    service: "Full Service",
    amount: 150,
    method: "Credit Card",
    status: "completed",
    date: "Dec 5, 2025",
    time: "1:45 PM",
  },
  {
    id: "TXN-008",
    client: "Daniel Martinez",
    email: "daniel@email.com",
    service: "Haircut",
    amount: 50,
    method: "Cash",
    status: "completed",
    date: "Dec 5, 2025",
    time: "11:00 AM",
  },
]

const statusConfig: Record<string, { icon: typeof CheckCircle2; color: string; bg: string }> = {
  completed: { icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  pending: { icon: Clock, color: "text-orange-500", bg: "bg-orange-500/10" },
  failed: { icon: XCircle, color: "text-red-500", bg: "bg-red-500/10" },
  refunded: { icon: AlertCircle, color: "text-blue-500", bg: "bg-blue-500/10" },
}

interface PaymentsTableProps {
  filter: string
  onFilterChange: (filter: string) => void
}

export function PaymentsTable({ filter, onFilterChange }: PaymentsTableProps) {
  const [search, setSearch] = useState("")

  const filteredTransactions = transactions.filter((tx) => filter === "all" || tx.status === filter)

  return (
    <div className="relative overflow-hidden rounded-xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl">
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-emerald-500/5 to-transparent rounded-full blur-3xl" />

      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative z-10">
        {/* Header */}
        <div className="p-4 border-b border-border/40">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-foreground">Transaction History</h3>
              <p className="text-xs text-muted-foreground">Recent payment activity</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search transactions..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="h-8 w-48 pl-9 pr-3 text-xs rounded-lg border border-border/50 bg-muted/30 focus:bg-background focus:border-emerald-500/50 focus:outline-none focus:ring-1 focus:ring-emerald-500/20 transition-all"
                />
              </div>
              <Button variant="outline" size="sm" className="h-8 px-2.5 border-border/50 bg-transparent">
                <Filter className="w-3.5 h-3.5" />
              </Button>
              <Button variant="outline" size="sm" className="h-8 px-2.5 border-border/50 bg-transparent">
                <Download className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>

          {/* Status Tabs */}
          <div className="flex items-center gap-2">
            {statusFilters.map((status) => (
              <button
                key={status.value}
                onClick={() => onFilterChange(status.value)}
                className={cn(
                  "px-3 py-1.5 text-xs font-medium rounded-lg transition-all flex items-center gap-1.5",
                  filter === status.value
                    ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/25"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
                )}
              >
                {status.label}
                <span
                  className={cn(
                    "px-1.5 py-0.5 rounded-full text-[10px]",
                    filter === status.value ? "bg-white/20" : "bg-muted",
                  )}
                >
                  {status.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/30">
                <th className="text-left p-4 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
                  Transaction
                </th>
                <th className="text-left p-4 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
                  Client
                </th>
                <th className="text-left p-4 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
                  Service
                </th>
                <th className="text-left p-4 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
                  Method
                </th>
                <th className="text-left p-4 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
                  Amount
                </th>
                <th className="text-left p-4 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
                  Status
                </th>
                <th className="text-left p-4 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
                  Date
                </th>
                <th className="text-right p-4 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((tx) => {
                const status = statusConfig[tx.status]
                return (
                  <tr key={tx.id} className="border-b border-border/20 hover:bg-muted/20 transition-colors">
                    <td className="p-4">
                      <span className="text-xs font-mono text-muted-foreground">{tx.id}</span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white text-[10px] font-bold">
                          {tx.client
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <div>
                          <p className="text-xs font-medium text-foreground">{tx.client}</p>
                          <p className="text-[10px] text-muted-foreground">{tx.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="text-xs text-foreground">{tx.service}</span>
                    </td>
                    <td className="p-4">
                      <span className="text-xs text-muted-foreground">{tx.method}</span>
                    </td>
                    <td className="p-4">
                      <span className="text-sm font-bold text-foreground">${tx.amount}</span>
                    </td>
                    <td className="p-4">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-medium",
                          status.bg,
                          status.color,
                        )}
                      >
                        <status.icon className="w-3 h-3" />
                        {tx.status.charAt(0).toUpperCase() + tx.status.slice(1)}
                      </span>
                    </td>
                    <td className="p-4">
                      <div>
                        <p className="text-xs text-foreground">{tx.date}</p>
                        <p className="text-[10px] text-muted-foreground">{tx.time}</p>
                      </div>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        {tx.status === "pending" && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 w-7 p-0 hover:bg-emerald-500/10 hover:text-emerald-500"
                          >
                            <RefreshCcw className="w-3.5 h-3.5" />
                          </Button>
                        )}
                        <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                          <MoreVertical className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-border/30 flex items-center justify-between">
          <p className="text-xs text-muted-foreground">Showing 1-8 of 156 transactions</p>
          <div className="flex items-center gap-1">
            <Button variant="outline" size="sm" className="h-7 px-2 text-xs bg-transparent" disabled>
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-7 w-7 p-0 text-xs bg-emerald-500/10 border-emerald-500/30 text-emerald-500"
            >
              1
            </Button>
            <Button variant="outline" size="sm" className="h-7 w-7 p-0 text-xs bg-transparent">
              2
            </Button>
            <Button variant="outline" size="sm" className="h-7 w-7 p-0 text-xs bg-transparent">
              3
            </Button>
            <Button variant="outline" size="sm" className="h-7 px-2 text-xs bg-transparent">
              Next
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
    </div>
  )
}
