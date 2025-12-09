"use client"

import { useState } from "react"
import { ReviewsHeader } from "./reviews-header"
import { ReviewsList } from "./reviews-list"
import { AddReviewDialog } from "./add-review-dialog"

export type Review = {
  id: string
  clientName: string
  clientEmail: string
  rating: number
  title: string
  comment: string
  barberName: string
  service: string
  status: "published" | "pending" | "rejected"
  helpful: number
  verified: boolean
  createdAt: string
  updatedAt: string
}

const initialReviews: Review[] = [
  {
    id: "1",
    clientName: "Michael Johnson",
    clientEmail: "michael@example.com",
    rating: 5,
    title: "Excellent Service!",
    comment: "Marcus did an amazing job with my fade. The attention to detail was incredible. Highly recommend!",
    barberName: "Marcus Reed",
    service: "Premium Fade",
    status: "published",
    helpful: 12,
    verified: true,
    createdAt: "2024-01-15",
    updatedAt: "2024-01-15",
  },
  {
    id: "2",
    clientName: "David Williams",
    clientEmail: "david@example.com",
    rating: 5,
    title: "Best barbershop in town",
    comment: "James is a true professional. The beard trim was perfect and the service was outstanding.",
    barberName: "James Wilson",
    service: "Beard Trim",
    status: "published",
    helpful: 8,
    verified: true,
    createdAt: "2024-01-14",
    updatedAt: "2024-01-14",
  },
  {
    id: "3",
    clientName: "Chris Brown",
    clientEmail: "chris@example.com",
    rating: 4,
    title: "Great experience",
    comment: "Good service overall, would come back again.",
    barberName: "Andre Thomas",
    service: "Haircut",
    status: "pending",
    helpful: 0,
    verified: false,
    createdAt: "2024-01-20",
    updatedAt: "2024-01-20",
  },
]

export function ReviewsManagementContent() {
  const [reviews, setReviews] = useState<Review[]>(initialReviews)
  const [selectedReview, setSelectedReview] = useState<Review | null>(null)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [filter, setFilter] = useState<"all" | "published" | "pending" | "rejected">("all")
  const [ratingFilter, setRatingFilter] = useState<"all" | "5" | "4" | "3" | "2" | "1">("all")
  const [searchQuery, setSearchQuery] = useState("")

  const handleAddReview = (newReview: Omit<Review, "id" | "createdAt" | "updatedAt" | "helpful">) => {
    const review: Review = {
      ...newReview,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      helpful: 0,
    }
    setReviews([...reviews, review])
  }

  const handleUpdateReview = (updatedReview: Review) => {
    setReviews(reviews.map((r) => (r.id === updatedReview.id ? { ...updatedReview, updatedAt: new Date().toISOString() } : r)))
  }

  const handleDeleteReview = (id: string) => {
    setReviews(reviews.filter((r) => r.id !== id))
  }

  const filteredReviews = reviews.filter((review) => {
    const matchesFilter = filter === "all" || review.status === filter
    const matchesRating = ratingFilter === "all" || review.rating.toString() === ratingFilter
    const matchesSearch = review.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      review.comment.toLowerCase().includes(searchQuery.toLowerCase()) ||
      review.barberName.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesRating && matchesSearch
  })

  return (
    <div className="space-y-5">
      <ReviewsHeader
        reviews={reviews}
        filter={filter}
        setFilter={setFilter}
        ratingFilter={ratingFilter}
        setRatingFilter={setRatingFilter}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onAddClick={() => {
          setSelectedReview(null)
          setIsAddDialogOpen(true)
        }}
      />
      <ReviewsList
        reviews={filteredReviews}
        onEdit={(review) => {
          setSelectedReview(review)
          setIsAddDialogOpen(true)
        }}
        onDelete={handleDeleteReview}
      />

      <AddReviewDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        review={selectedReview}
        onSave={selectedReview ? handleUpdateReview : handleAddReview}
        onClose={() => {
          setSelectedReview(null)
          setIsAddDialogOpen(false)
        }}
      />
    </div>
  )
}
