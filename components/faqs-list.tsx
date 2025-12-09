"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MoreVertical, Edit, Trash2, Eye, ThumbsUp, ThumbsDown, ArrowUp, ArrowDown } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { FAQ } from "./faqs-management-content"
import { cn } from "@/lib/utils"

interface FAQsListProps {
  faqs: FAQ[]
  onEdit: (faq: FAQ) => void
  onDelete: (id: string) => void
}

const statusConfig = {
  published: {
    label: "Published",
    className: "bg-emerald-500/15 text-emerald-500 border-emerald-500/30",
  },
  draft: {
    label: "Draft",
    className: "bg-amber-500/15 text-amber-500 border-amber-500/30",
  },
}

export function FAQsList({ faqs, onEdit, onDelete }: FAQsListProps) {
  return (
    <div className="space-y-3">
      {faqs.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground">No FAQs found. Create your first FAQ!</p>
        </Card>
      ) : (
        faqs.map((faq) => {
          const status = statusConfig[faq.status]

          return (
            <Card
              key={faq.id}
              className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 shadow-xl shadow-black/5 hover:shadow-2xl hover:shadow-blue-500/5 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/[0.03] via-transparent to-blue-500/[0.02]" />

              <CardContent className="relative z-10 p-5">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-foreground mb-2">{faq.question}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-2">{faq.answer}</p>
                      </div>

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button className="p-1.5 rounded-lg hover:bg-muted/60 transition-colors opacity-0 group-hover:opacity-100 ml-2">
                            <MoreVertical className="w-4 h-4 text-muted-foreground" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                          <DropdownMenuItem onClick={() => onEdit(faq)}>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit FAQ
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() => onDelete(faq.id)}
                            className="text-destructive focus:text-destructive"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete FAQ
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    <div className="flex items-center gap-3 mb-3">
                      <Badge variant="outline" className={cn("text-xs font-semibold px-2 py-0.5 border", status.className)}>
                        {status.label}
                      </Badge>
                      <Badge variant="outline" className="text-xs bg-muted/30 text-muted-foreground border-border/30">
                        {faq.category}
                      </Badge>
                      <Badge variant="outline" className="text-xs bg-muted/30 text-muted-foreground border-border/30">
                        Order: {faq.order}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Eye className="w-4 h-4" />
                        <span className="font-semibold">{faq.views.toLocaleString()}</span>
                        <span className="text-xs">views</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <ThumbsUp className="w-4 h-4 text-emerald-500" />
                        <span className="font-semibold">{faq.helpful}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <ThumbsDown className="w-4 h-4 text-red-500" />
                        <span className="font-semibold">{faq.notHelpful}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>

              <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
            </Card>
          )
        })
      )}
    </div>
  )
}
