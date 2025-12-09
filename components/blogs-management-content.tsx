"use client"

import { useState } from "react"
import { BlogsHeader } from "./blogs-header"
import { BlogsList } from "./blogs-list"
import { AddBlogDialog } from "./add-blog-dialog"
import { BlogAnalyticsDialog } from "./blog-analytics-dialog"

export type Blog = {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  author: string
  category: string
  tags: string[]
  featuredImage: string
  status: "published" | "draft" | "archived"
  publishedAt: string | null
  createdAt: string
  updatedAt: string
  views: number
  likes: number
  comments: number
  seoTitle?: string
  seoDescription?: string
}

const initialBlogs: Blog[] = [
  {
    id: "1",
    title: "5 Trending Haircuts for 2024",
    slug: "5-trending-haircuts-2024",
    excerpt: "Discover the hottest haircut trends that will dominate 2024. From textured crops to modern fades.",
    content: "Full content here...",
    author: "Marcus Reed",
    category: "Trends",
    tags: ["haircuts", "trends", "2024"],
    featuredImage: "/placeholder.jpg",
    status: "published",
    publishedAt: "2024-01-15",
    createdAt: "2024-01-10",
    updatedAt: "2024-01-15",
    views: 1250,
    likes: 89,
    comments: 12,
    seoTitle: "5 Trending Haircuts for 2024 | TRIMZ",
    seoDescription: "Discover the hottest haircut trends for 2024",
  },
  {
    id: "2",
    title: "Beard Care Essentials: A Complete Guide",
    slug: "beard-care-essentials-guide",
    excerpt: "Everything you need to know about maintaining a healthy, well-groomed beard.",
    content: "Full content here...",
    author: "James Wilson",
    category: "Grooming",
    tags: ["beard", "grooming", "tips"],
    featuredImage: "/placeholder.jpg",
    status: "published",
    publishedAt: "2024-01-12",
    createdAt: "2024-01-08",
    updatedAt: "2024-01-12",
    views: 890,
    likes: 67,
    comments: 8,
  },
  {
    id: "3",
    title: "The Art of the Perfect Fade",
    slug: "art-of-perfect-fade",
    excerpt: "Master the technique behind creating flawless fades that clients love.",
    content: "Full content here...",
    author: "Andre Thomas",
    category: "Techniques",
    tags: ["fade", "technique", "tutorial"],
    featuredImage: "/placeholder.jpg",
    status: "draft",
    publishedAt: null,
    createdAt: "2024-01-20",
    updatedAt: "2024-01-20",
    views: 0,
    likes: 0,
    comments: 0,
  },
]

export function BlogsManagementContent() {
  const [blogs, setBlogs] = useState<Blog[]>(initialBlogs)
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isAnalyticsDialogOpen, setIsAnalyticsDialogOpen] = useState(false)
  const [filter, setFilter] = useState<"all" | "published" | "draft" | "archived">("all")
  const [searchQuery, setSearchQuery] = useState("")

  const handleAddBlog = (newBlog: Omit<Blog, "id" | "createdAt" | "updatedAt" | "views" | "likes" | "comments">) => {
    const blog: Blog = {
      ...newBlog,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      views: 0,
      likes: 0,
      comments: 0,
    }
    setBlogs([...blogs, blog])
  }

  const handleUpdateBlog = (updatedBlog: Blog) => {
    setBlogs(blogs.map((b) => (b.id === updatedBlog.id ? { ...updatedBlog, updatedAt: new Date().toISOString() } : b)))
  }

  const handleDeleteBlog = (id: string) => {
    setBlogs(blogs.filter((b) => b.id !== id))
  }

  const filteredBlogs = blogs.filter((blog) => {
    const matchesFilter = filter === "all" || blog.status === filter
    const matchesSearch = blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesFilter && matchesSearch
  })

  return (
    <div className="space-y-5">
      <BlogsHeader
        blogs={blogs}
        filter={filter}
        setFilter={setFilter}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onAddClick={() => {
          setSelectedBlog(null)
          setIsAddDialogOpen(true)
        }}
      />
      <BlogsList
        blogs={filteredBlogs}
        onEdit={(blog) => {
          setSelectedBlog(blog)
          setIsAddDialogOpen(true)
        }}
        onDelete={handleDeleteBlog}
        onViewAnalytics={(blog) => {
          setSelectedBlog(blog)
          setIsAnalyticsDialogOpen(true)
        }}
      />

      <AddBlogDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        blog={selectedBlog}
        onSave={selectedBlog ? handleUpdateBlog : handleAddBlog}
        onClose={() => {
          setSelectedBlog(null)
          setIsAddDialogOpen(false)
        }}
      />

      {selectedBlog && (
        <BlogAnalyticsDialog
          open={isAnalyticsDialogOpen}
          onOpenChange={setIsAnalyticsDialogOpen}
          blog={selectedBlog}
        />
      )}
    </div>
  )
}
