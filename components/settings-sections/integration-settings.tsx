"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import {
  Calendar,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  Linkedin,
  Zap,
  CheckCircle2,
  XCircle,
  ExternalLink,
} from "lucide-react"

export function IntegrationSettings() {
  const integrations = [
    {
      id: "google-calendar",
      name: "Google Calendar",
      description: "Sync appointments with Google Calendar",
      icon: Calendar,
      status: "connected",
      enabled: true,
    },
    {
      id: "instagram",
      name: "Instagram",
      description: "Connect Instagram for social media management",
      icon: Instagram,
      status: "disconnected",
      enabled: false,
    },
    {
      id: "facebook",
      name: "Facebook",
      description: "Manage Facebook page and posts",
      icon: Facebook,
      status: "disconnected",
      enabled: false,
    },
    {
      id: "twitter",
      name: "Twitter",
      description: "Schedule and manage tweets",
      icon: Twitter,
      status: "disconnected",
      enabled: false,
    },
  ]

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-500" />
            Third-Party Integrations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {integrations.map((integration) => {
              const Icon = integration.icon
              return (
                <div
                  key={integration.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-muted/30 border border-border/20 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-500/5 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-blue-500" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-foreground">{integration.name}</h3>
                      <p className="text-xs text-muted-foreground">{integration.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge
                      variant="outline"
                      className={
                        integration.status === "connected"
                          ? "bg-emerald-500/15 text-emerald-500 border-emerald-500/30"
                          : "bg-muted/50 text-muted-foreground border-border/50"
                      }
                    >
                      {integration.status === "connected" ? (
                        <>
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          Connected
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3 h-3 mr-1" />
                          Not Connected
                        </>
                      )}
                    </Badge>
                    {integration.status === "connected" ? (
                      <Button variant="outline" size="sm">
                        Manage
                      </Button>
                    ) : (
                      <Button size="sm" className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white">
                        Connect
                      </Button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Webhooks</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="p-4 rounded-lg bg-muted/30 border border-border/20">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-sm font-semibold text-foreground">Booking Created Webhook</p>
                  <p className="text-xs text-muted-foreground">https://api.example.com/webhooks/booking</p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
            <Button variant="outline" className="w-full">
              <ExternalLink className="w-4 h-4 mr-2" />
              Add New Webhook
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
