"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import {
  Settings,
  Sparkles,
  Building2,
  Key,
  Bell,
  Shield,
  Palette,
  CreditCard,
  Zap,
} from "lucide-react"
import { GeneralSettings } from "./settings-sections/general-settings"
import { APISettings } from "./settings-sections/api-settings"
import { NotificationSettings } from "./settings-sections/notification-settings"
import { SecuritySettings } from "./settings-sections/security-settings"
import { AppearanceSettings } from "./settings-sections/appearance-settings"
import { BillingSettings } from "./settings-sections/billing-settings"
import { IntegrationSettings } from "./settings-sections/integration-settings"

const settingsTabs = [
  { id: "general", label: "General", icon: Building2 },
  { id: "api", label: "API Integrations", icon: Key },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "integrations", label: "Integrations", icon: Zap },
]

export function SettingsContent() {
  const [activeTab, setActiveTab] = useState("general")

  const renderTabContent = () => {
    switch (activeTab) {
      case "general":
        return <GeneralSettings />
      case "api":
        return <APISettings />
      case "notifications":
        return <NotificationSettings />
      case "security":
        return <SecuritySettings />
      case "appearance":
        return <AppearanceSettings />
      case "billing":
        return <BillingSettings />
      case "integrations":
        return <IntegrationSettings />
      default:
        return <GeneralSettings />
    }
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl shadow-2xl shadow-black/5">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/[0.03] via-transparent to-emerald-500/[0.05]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-emerald-500/10 via-emerald-500/5 to-transparent rounded-full blur-3xl" />

        <div className="relative z-10 p-6">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400 via-emerald-500 to-emerald-600 flex items-center justify-center shadow-xl shadow-emerald-500/30">
                <Settings className="w-7 h-7 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-br from-white to-gray-100 flex items-center justify-center shadow-lg">
                <Sparkles className="w-3 h-3 text-emerald-500" />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground tracking-tight">Settings</h1>
              <p className="text-sm text-muted-foreground mt-0.5">Manage your business settings and integrations</p>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
      </div>

      {/* Settings Layout */}
      <div className="grid grid-cols-12 gap-5">
        {/* Sidebar Navigation */}
        <div className="col-span-3">
          <Card className="sticky top-5">
            <CardContent className="p-2">
              <nav className="space-y-1">
                {settingsTabs.map((tab) => {
                  const Icon = tab.icon
                  const isActive = activeTab === tab.id
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                        isActive
                          ? "bg-gradient-to-r from-emerald-500/20 to-emerald-500/5 text-emerald-400"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? "text-emerald-400" : ""}`} />
                      <span>{tab.label}</span>
                    </button>
                  )
                })}
              </nav>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="col-span-9">
          {renderTabContent()}
        </div>
      </div>
    </div>
  )
}
