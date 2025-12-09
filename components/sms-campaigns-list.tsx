"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MoreVertical, Edit, Trash2, Send, CheckCircle2, XCircle, MousePointerClick, Calendar, Clock } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { SMSCampaign } from "./sms-campaigns-content"
import { cn } from "@/lib/utils"

interface SMSCampaignsListProps {
  campaigns: SMSCampaign[]
  onEdit: (campaign: SMSCampaign) => void
  onDelete: (id: string) => void
}

const statusConfig = {
  draft: { label: "Draft", icon: Clock, className: "bg-muted/50 text-muted-foreground border-border/50" },
  scheduled: { label: "Scheduled", icon: Calendar, className: "bg-blue-500/15 text-blue-500 border-blue-500/30" },
  sending: { label: "Sending", icon: Send, className: "bg-purple-500/15 text-purple-500 border-purple-500/30" },
  sent: { label: "Sent", icon: CheckCircle2, className: "bg-emerald-500/15 text-emerald-500 border-emerald-500/30" },
  paused: { label: "Paused", icon: Clock, className: "bg-amber-500/15 text-amber-500 border-amber-500/30" },
}

export function SMSCampaignsList({ campaigns, onEdit, onDelete }: SMSCampaignsListProps) {
  const formatDate = (dateString: string | null) => {
    if (!dateString) return "Not scheduled"
    const date = new Date(dateString)
    return date.toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit" })
  }

  return (
    <div className="space-y-3">
      {campaigns.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground">No SMS campaigns found. Create your first campaign!</p>
        </Card>
      ) : (
        campaigns.map((campaign) => {
          const status = statusConfig[campaign.status]
          const StatusIcon = status.icon

          return (
            <Card
              key={campaign.id}
              className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl border-border/30 shadow-xl shadow-black/5 hover:shadow-2xl hover:shadow-emerald-500/5 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.03] via-transparent to-emerald-500/[0.02]" />

              <CardContent className="relative z-10 p-5">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-foreground mb-2">{campaign.name}</h3>
                        <div className="p-3 rounded-lg bg-muted/30 border border-border/20 mb-3">
                          <p className="text-sm text-foreground">{campaign.message}</p>
                          <p className="text-xs text-muted-foreground mt-2">{campaign.message.length} characters</p>
                        </div>
                      </div>

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button className="p-1.5 rounded-lg hover:bg-muted/60 transition-colors opacity-0 group-hover:opacity-100 ml-2">
                            <MoreVertical className="w-4 h-4 text-muted-foreground" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                          <DropdownMenuItem onClick={() => onEdit(campaign)}>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit Campaign
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() => onDelete(campaign.id)}
                            className="text-destructive focus:text-destructive"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete Campaign
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    <div className="flex items-center gap-3 mb-3">
                      <Badge variant="outline" className={cn("text-xs font-semibold px-2 py-0.5 border", status.className)}>
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {status.label}
                      </Badge>
                      <Badge variant="outline" className="text-xs bg-muted/30 text-muted-foreground border-border/30">
                        {campaign.recipientSegment}
                      </Badge>
                      <Badge variant="outline" className="text-xs bg-muted/30 text-muted-foreground border-border/30">
                        {campaign.recipientCount} recipients
                      </Badge>
                    </div>

                    {campaign.status === "sent" && (
                      <div className="grid grid-cols-4 gap-3 p-3 rounded-lg bg-muted/30">
                        <div>
                          <p className="text-xs text-muted-foreground mb-0.5">Delivered</p>
                          <div className="flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                            <p className="text-sm font-bold text-foreground">{campaign.delivered}</p>
                          </div>
                          <p className="text-[10px] text-muted-foreground">{campaign.deliveryRate.toFixed(1)}%</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-0.5">Failed</p>
                          <div className="flex items-center gap-1">
                            <XCircle className="w-3.5 h-3.5 text-red-500" />
                            <p className="text-sm font-bold text-foreground">{campaign.failed}</p>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-0.5">Clicks</p>
                          <div className="flex items-center gap-1">
                            <MousePointerClick className="w-3.5 h-3.5 text-blue-500" />
                            <p className="text-sm font-bold text-foreground">{campaign.clicked}</p>
                          </div>
                          <p className="text-[10px] text-muted-foreground">{campaign.clickRate.toFixed(1)}%</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-0.5">Sent</p>
                          <p className="text-sm font-bold text-foreground">{formatDate(campaign.sentAt)}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>

              <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
            </Card>
          )
        })
      )}
    </div>
  )
}
