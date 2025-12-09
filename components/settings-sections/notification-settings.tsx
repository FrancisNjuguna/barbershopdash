"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Bell, Mail, MessageSquare, Save } from "lucide-react"

export function NotificationSettings() {
  const [settings, setSettings] = useState({
    emailNotifications: {
      newBooking: true,
      bookingCancellation: true,
      paymentReceived: true,
      lowStock: true,
      dailyReport: false,
      weeklyReport: true,
    },
    smsNotifications: {
      appointmentReminder: true,
      bookingConfirmation: true,
      paymentReceived: false,
      promotional: false,
    },
    pushNotifications: {
      newBooking: true,
      bookingReminder: true,
      paymentReceived: true,
      systemUpdates: false,
    },
  })

  const handleSave = () => {
    alert("Notification settings saved!")
  }

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mail className="w-5 h-5 text-blue-500" />
            Email Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {Object.entries(settings.emailNotifications).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/20">
              <div>
                <Label className="text-sm font-semibold">{formatLabel(key)}</Label>
                <p className="text-xs text-muted-foreground mt-0.5">{getDescription(key, "email")}</p>
              </div>
              <Switch
                checked={value}
                onCheckedChange={(checked) =>
                  setSettings({
                    ...settings,
                    emailNotifications: { ...settings.emailNotifications, [key]: checked },
                  })
                }
              />
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-emerald-500" />
            SMS Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {Object.entries(settings.smsNotifications).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/20">
              <div>
                <Label className="text-sm font-semibold">{formatLabel(key)}</Label>
                <p className="text-xs text-muted-foreground mt-0.5">{getDescription(key, "sms")}</p>
              </div>
              <Switch
                checked={value}
                onCheckedChange={(checked) =>
                  setSettings({
                    ...settings,
                    smsNotifications: { ...settings.smsNotifications, [key]: checked },
                  })
                }
              />
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-purple-500" />
            Push Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {Object.entries(settings.pushNotifications).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/20">
              <div>
                <Label className="text-sm font-semibold">{formatLabel(key)}</Label>
                <p className="text-xs text-muted-foreground mt-0.5">{getDescription(key, "push")}</p>
              </div>
              <Switch
                checked={value}
                onCheckedChange={(checked) =>
                  setSettings({
                    ...settings,
                    pushNotifications: { ...settings.pushNotifications, [key]: checked },
                  })
                }
              />
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleSave} className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white">
          <Save className="w-4 h-4 mr-2" />
          Save Notification Settings
        </Button>
      </div>
    </div>
  )
}

function formatLabel(key: string) {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (str) => str.toUpperCase())
    .trim()
}

function getDescription(key: string, type: string) {
  const descriptions: Record<string, string> = {
    newBooking: "Get notified when a new booking is made",
    bookingCancellation: "Receive alerts for booking cancellations",
    paymentReceived: "Notifications for successful payments",
    lowStock: "Alerts when inventory is running low",
    dailyReport: "Daily summary of business activities",
    weeklyReport: "Weekly business performance report",
    appointmentReminder: "Send reminders before appointments",
    bookingConfirmation: "Confirm bookings via SMS",
    promotional: "Promotional messages and offers",
    bookingReminder: "Push notifications for upcoming appointments",
    systemUpdates: "Important system updates and maintenance",
  }
  return descriptions[key] || "Notification setting"
}
