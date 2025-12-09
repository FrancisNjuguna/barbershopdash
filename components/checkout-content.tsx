"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  ShoppingCart,
  Plus,
  Minus,
  X,
  Search,
  CreditCard,
  Banknote,
  Smartphone,
  Receipt,
  User,
  Percent,
} from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { Product } from "./products-management-content"

// Mock products for checkout
const availableProducts: Product[] = [
  {
    id: "1",
    name: "Premium Hair Pomade",
    description: "High-quality styling pomade",
    sku: "POM-001",
    category: "Styling Products",
    price: 20.00,
    cost: 12.00,
    stock: 45,
    lowStockThreshold: 20,
    imageUrl: "/placeholder.jpg",
    status: "active",
    tags: ["pomade"],
    taxRate: 8.5,
    createdAt: "",
    updatedAt: "",
    totalSales: 0,
    totalRevenue: 0,
  },
  {
    id: "2",
    name: "Beard Oil Set",
    description: "Complete beard care set",
    sku: "BOS-002",
    category: "Beard Care",
    price: 25.00,
    cost: 15.00,
    stock: 12,
    lowStockThreshold: 20,
    imageUrl: "/placeholder.jpg",
    status: "active",
    tags: ["beard"],
    taxRate: 8.5,
    createdAt: "",
    updatedAt: "",
    totalSales: 0,
    totalRevenue: 0,
  },
]

type CartItem = {
  product: Product
  quantity: number
}

export function CheckoutContent() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [customerName, setCustomerName] = useState("")
  const [customerEmail, setCustomerEmail] = useState("")
  const [discount, setDiscount] = useState(0)
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "card" | "digital">("card")
  const [barberName, setBarberName] = useState("")

  const addToCart = (product: Product) => {
    const existingItem = cart.find((item) => item.product.id === product.id)
    if (existingItem) {
      setCart(cart.map((item) =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCart([...cart, { product, quantity: 1 }])
    }
  }

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart(cart.filter((item) => item.product.id !== productId))
    } else {
      setCart(cart.map((item) =>
        item.product.id === productId
          ? { ...item, quantity }
          : item
      ))
    }
  }

  const removeFromCart = (productId: string) => {
    setCart(cart.filter((item) => item.product.id !== productId))
  }

  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0)
  const tax = cart.reduce((sum, item) => {
    const itemSubtotal = item.product.price * item.quantity
    return sum + (itemSubtotal * (item.product.taxRate / 100))
  }, 0)
  const total = subtotal - discount + tax

  const filteredProducts = availableProducts.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.sku.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleCheckout = () => {
    // In real app, this would process the transaction
    alert(`Transaction completed! Total: $${total.toFixed(2)}`)
    // Reset cart and form
    setCart([])
    setCustomerName("")
    setCustomerEmail("")
    setDiscount(0)
  }

  return (
    <div className="grid grid-cols-12 gap-5 h-[calc(100vh-8rem)]">
      {/* Products Sidebar */}
      <div className="col-span-4 space-y-4 overflow-y-auto">
        <Card className="sticky top-0 z-10">
          <CardContent className="p-4">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <div className="text-sm text-muted-foreground">
              {filteredProducts.length} products available
            </div>
          </CardContent>
        </Card>

        <div className="space-y-2">
          {filteredProducts.map((product) => (
            <Card
              key={product.id}
              className="cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => addToCart(product)}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold text-foreground truncate">{product.name}</h3>
                    <p className="text-xs text-muted-foreground">{product.sku}</p>
                    <p className="text-sm font-bold text-emerald-500 mt-1">${product.price.toFixed(2)}</p>
                  </div>
                  <Button size="sm" variant="outline">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Cart & Checkout */}
      <div className="col-span-8 space-y-4">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg">
                <ShoppingCart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Checkout</h1>
                <p className="text-sm text-muted-foreground">Process customer transaction</p>
              </div>
            </div>

            {/* Customer Info */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="space-y-2">
                <Label htmlFor="customerName">Customer Name</Label>
                <Input
                  id="customerName"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter customer name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="customerEmail">Email (Optional)</Label>
                <Input
                  id="customerEmail"
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="customer@example.com"
                />
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <Label htmlFor="barberName">Barber (Optional)</Label>
              <Select value={barberName} onValueChange={setBarberName}>
                <SelectTrigger id="barberName">
                  <SelectValue placeholder="Select barber" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Marcus Reed">Marcus Reed</SelectItem>
                  <SelectItem value="James Wilson">James Wilson</SelectItem>
                  <SelectItem value="Andre Thomas">Andre Thomas</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Cart Items */}
            <div className="space-y-2 mb-4">
              <h3 className="text-sm font-bold text-foreground mb-2">Cart Items</h3>
              {cart.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground border border-dashed rounded-lg">
                  No items in cart. Add products to get started.
                </div>
              ) : (
                <div className="space-y-2">
                  {cart.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/20"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-foreground truncate">{item.product.name}</p>
                        <p className="text-xs text-muted-foreground">${item.product.price.toFixed(2)} each</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        >
                          <Minus className="w-3 h-3" />
                        </Button>
                        <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                        <span className="w-20 text-right text-sm font-bold">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </span>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-destructive"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Totals */}
            <Card className="mb-4">
              <CardContent className="p-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Subtotal</span>
                    <span className="text-sm font-semibold text-foreground">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Percent className="w-3 h-3 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">Discount</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Input
                        type="number"
                        step="0.01"
                        min="0"
                        max={subtotal}
                        value={discount}
                        onChange={(e) => setDiscount(parseFloat(e.target.value) || 0)}
                        className="w-20 h-7 text-right"
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Tax</span>
                    <span className="text-sm font-semibold text-foreground">${tax.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-border pt-2 mt-2">
                    <div className="flex items-center justify-between">
                      <span className="text-base font-bold text-foreground">Total</span>
                      <span className="text-xl font-bold text-emerald-500">${total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <div className="space-y-2 mb-4">
              <Label>Payment Method</Label>
              <div className="grid grid-cols-3 gap-2">
                <Button
                  type="button"
                  variant={paymentMethod === "cash" ? "default" : "outline"}
                  onClick={() => setPaymentMethod("cash")}
                  className="flex items-center gap-2"
                >
                  <Banknote className="w-4 h-4" />
                  Cash
                </Button>
                <Button
                  type="button"
                  variant={paymentMethod === "card" ? "default" : "outline"}
                  onClick={() => setPaymentMethod("card")}
                  className="flex items-center gap-2"
                >
                  <CreditCard className="w-4 h-4" />
                  Card
                </Button>
                <Button
                  type="button"
                  variant={paymentMethod === "digital" ? "default" : "outline"}
                  onClick={() => setPaymentMethod("digital")}
                  className="flex items-center gap-2"
                >
                  <Smartphone className="w-4 h-4" />
                  Digital
                </Button>
              </div>
            </div>

            {/* Checkout Button */}
            <Button
              onClick={handleCheckout}
              disabled={cart.length === 0}
              className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg shadow-emerald-500/25 h-12 text-base font-semibold"
            >
              <Receipt className="w-5 h-5 mr-2" />
              Complete Transaction - ${total.toFixed(2)}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
