"use client"

import { useState } from "react"
import { SalesHeader } from "./sales-header"
import { SalesList } from "./sales-list"
import { TransactionDetailsDialog } from "./transaction-details-dialog"

export type Transaction = {
  id: string
  transactionNumber: string
  customerName: string
  customerEmail?: string
  items: Array<{
    productId: string
    productName: string
    quantity: number
    price: number
    subtotal: number
  }>
  subtotal: number
  tax: number
  discount: number
  total: number
  paymentMethod: "cash" | "card" | "digital"
  status: "completed" | "refunded" | "pending"
  barberName?: string
  notes?: string
  createdAt: string
}

const initialTransactions: Transaction[] = [
  {
    id: "1",
    transactionNumber: "TXN-2024-001",
    customerName: "Michael Johnson",
    customerEmail: "michael@example.com",
    items: [
      { productId: "1", productName: "Premium Hair Pomade", quantity: 2, price: 20.00, subtotal: 40.00 },
      { productId: "2", productName: "Beard Oil Set", quantity: 1, price: 25.00, subtotal: 25.00 },
    ],
    subtotal: 65.00,
    tax: 5.53,
    discount: 0,
    total: 70.53,
    paymentMethod: "card",
    status: "completed",
    barberName: "Marcus Reed",
    createdAt: "2024-01-20T10:30:00",
  },
  {
    id: "2",
    transactionNumber: "TXN-2024-002",
    customerName: "David Williams",
    items: [
      { productId: "3", productName: "Styling Gel", quantity: 1, price: 15.00, subtotal: 15.00 },
    ],
    subtotal: 15.00,
    tax: 1.28,
    discount: 0,
    total: 16.28,
    paymentMethod: "cash",
    status: "completed",
    createdAt: "2024-01-20T09:15:00",
  },
]

export function SalesManagementContent() {
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions)
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null)
  const [isDetailsDialogOpen, setIsDetailsDialogOpen] = useState(false)
  const [filter, setFilter] = useState<"all" | "completed" | "refunded" | "pending">("all")
  const [dateFilter, setDateFilter] = useState<"today" | "week" | "month" | "all">("today")
  const [searchQuery, setSearchQuery] = useState("")

  const handleViewDetails = (transaction: Transaction) => {
    setSelectedTransaction(transaction)
    setIsDetailsDialogOpen(true)
  }

  const filteredTransactions = transactions.filter((txn) => {
    const matchesFilter = filter === "all" || txn.status === filter
    const matchesSearch = txn.transactionNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      txn.customerName.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <div className="space-y-5">
      <SalesHeader
        transactions={transactions}
        filter={filter}
        setFilter={setFilter}
        dateFilter={dateFilter}
        setDateFilter={setDateFilter}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      <SalesList
        transactions={filteredTransactions}
        onViewDetails={handleViewDetails}
      />

      {selectedTransaction && (
        <TransactionDetailsDialog
          open={isDetailsDialogOpen}
          onOpenChange={setIsDetailsDialogOpen}
          transaction={selectedTransaction}
        />
      )}
    </div>
  )
}
