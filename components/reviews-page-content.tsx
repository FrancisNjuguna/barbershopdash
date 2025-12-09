"use client"

import { useState } from "react"
import { ReviewsHeader } from "./reviews-header"
import { ReviewsList } from "./reviews-list"
import { ReviewsSidebar } from "./reviews-sidebar"
import type { Review } from "./reviews-management-content"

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

export function ReviewsPageContent() {
  const [reviews, setReviews] = useState<Review[]>(initialReviews)
  const [filter, setFilter] = useState<"all" | "published" | "pending" | "rejected">("all")
  const [ratingFilter, setRatingFilter] = useState<"all" | "5" | "4" | "3" | "2" | "1">("all")
  const [searchQuery, setSearchQuery] = useState("")

  const handleAddClick = () => {
    // TODO: Implement add review dialog
    console.log("Add review clicked")
  }

  const handleEdit = (review: Review) => {
    // TODO: Implement edit review dialog
    console.log("Edit review:", review)
  }

  const handleDelete = (id: string) => {
    setReviews(reviews.filter((r) => r.id !== id))
  }

  // Filter reviews based on filter, ratingFilter, and searchQuery
  const filteredReviews = reviews.filter((review) => {
    const matchesFilter = filter === "all" || review.status === filter
    const matchesRating = ratingFilter === "all" || review.rating.toString() === ratingFilter
    const matchesSearch =
      searchQuery === "" ||
      review.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      review.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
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
        onAddClick={handleAddClick}
      />

      <div className="grid grid-cols-12 gap-5">
        <div className="col-span-8">
          <ReviewsList reviews={filteredReviews} onEdit={handleEdit} onDelete={handleDelete} />
        </div>
        <div className="col-span-4">
          <ReviewsSidebar />
        </div>
      </div>
    </div>
  )
}
