"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Mail,
  MessageSquare,
  CreditCard,
  CheckCircle2,
  XCircle,
  Key,
  Eye,
  EyeOff,
  Save,
  TestTube,
} from "lucide-react"

type APIStatus = "connected" | "disconnected" | "testing"

interface APIConfig {
  id: string
  name: string
  provider: string
  status: APIStatus
  apiKey: string
  apiSecret?: string
  enabled: boolean
}

export function APISettings() {
  const [emailConfig, setEmailConfig] = useState<APIConfig>({
    id: "email",
    name: "Email Service",
    provider: "sendgrid",
    status: "connected",
    apiKey: "SG.********************",
    enabled: true,
  })

  const [smsConfig, setSMSConfig] = useState<APIConfig>({
    id: "sms",
    name: "SMS Service",
    provider: "twilio",
    status: "connected",
    apiKey: "AC********************",
    apiSecret: "********************",
    enabled: true,
  })

  const [paymentConfig, setPaymentConfig] = useState<APIConfig>({
    id: "payment",
    name: "Payment Gateway",
    provider: "stripe",
    status: "connected",
    apiKey: "sk_live_********************",
    enabled: true,
  })

  const [showSecrets, setShowSecrets] = useState<Record<string, boolean>>({})

  const emailProviders = [
    { value: "sendgrid", label: "SendGrid" },
    { value: "mailgun", label: "Mailgun" },
    { value: "ses", label: "Amazon SES" },
    { value: "postmark", label: "Postmark" },
  ]

  const smsProviders = [
    { value: "twilio", label: "Twilio" },
    { value: "vonage", label: "Vonage (Nexmo)" },
    { value: "messagebird", label: "MessageBird" },
    { value: "plivo", label: "Plivo" },
  ]

  const paymentProviders = [
    { value: "stripe", label: "Stripe" },
    { value: "paypal", label: "PayPal" },
    { value: "square", label: "Square" },
    { value: "braintree", label: "Braintree" },
  ]

  const toggleSecret = (id: string) => {
    setShowSecrets({ ...showSecrets, [id]: !showSecrets[id] })
  }

  const testConnection = (id: string) => {
    // Test connection logic
    alert(`Testing ${id} connection...`)
  }

  return (
    <div className="space-y-5">
      {/* Email API */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-blue-500" />
              Email Service API
            </CardTitle>
            <div className="flex items-center gap-2">
              <Switch
                checked={emailConfig.enabled}
                onCheckedChange={(checked) => setEmailConfig({ ...emailConfig, enabled: checked })}
              />
              <Badge
                variant="outline"
                className={
                  emailConfig.status === "connected"
                    ? "bg-emerald-500/15 text-emerald-500 border-emerald-500/30"
                    : "bg-red-500/15 text-red-500 border-red-500/30"
                }
              >
                {emailConfig.status === "connected" ? (
                  <>
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    Connected
                  </>
                ) : (
                  <>
                    <XCircle className="w-3 h-3 mr-1" />
                    Disconnected
                  </>
                )}
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="emailProvider">Email Provider *</Label>
            <Select
              value={emailConfig.provider}
              onValueChange={(value) => setEmailConfig({ ...emailConfig, provider: value })}
            >
              <SelectTrigger id="emailProvider">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {emailProviders.map((provider) => (
                  <SelectItem key={provider.value} value={provider.value}>
                    {provider.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="emailApiKey">API Key *</Label>
            <div className="relative">
              <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="emailApiKey"
                type={showSecrets.email ? "text" : "password"}
                value={emailConfig.apiKey}
                onChange={(e) => setEmailConfig({ ...emailConfig, apiKey: e.target.value })}
                className="pl-9 pr-9"
                placeholder="Enter API key"
              />
              <button
                type="button"
                onClick={() => toggleSecret("email")}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                {showSecrets.email ? (
                  <EyeOff className="w-4 h-4 text-muted-foreground" />
                ) : (
                  <Eye className="w-4 h-4 text-muted-foreground" />
                )}
              </button>
            </div>
          </div>

          {emailConfig.provider === "sendgrid" && (
            <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
              <p className="text-xs text-muted-foreground mb-1">SendGrid Setup</p>
              <p className="text-sm text-foreground">
                Get your API key from SendGrid Dashboard → Settings → API Keys
              </p>
            </div>
          )}

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => testConnection("email")}
            >
              <TestTube className="w-4 h-4 mr-2" />
              Test Connection
            </Button>
            <Button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white">
              <Save className="w-4 h-4 mr-2" />
              Save Configuration
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* SMS API */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-emerald-500" />
              SMS Service API
            </CardTitle>
            <div className="flex items-center gap-2">
              <Switch
                checked={smsConfig.enabled}
                onCheckedChange={(checked) => setSMSConfig({ ...smsConfig, enabled: checked })}
              />
              <Badge
                variant="outline"
                className={
                  smsConfig.status === "connected"
                    ? "bg-emerald-500/15 text-emerald-500 border-emerald-500/30"
                    : "bg-red-500/15 text-red-500 border-red-500/30"
                }
              >
                {smsConfig.status === "connected" ? (
                  <>
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    Connected
                  </>
                ) : (
                  <>
                    <XCircle className="w-3 h-3 mr-1" />
                    Disconnected
                  </>
                )}
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="smsProvider">SMS Provider *</Label>
            <Select
              value={smsConfig.provider}
              onValueChange={(value) => setSMSConfig({ ...smsConfig, provider: value })}
            >
              <SelectTrigger id="smsProvider">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {smsProviders.map((provider) => (
                  <SelectItem key={provider.value} value={provider.value}>
                    {provider.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="smsApiKey">API Key / Account SID *</Label>
            <div className="relative">
              <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="smsApiKey"
                type={showSecrets.sms ? "text" : "password"}
                value={smsConfig.apiKey}
                onChange={(e) => setSMSConfig({ ...smsConfig, apiKey: e.target.value })}
                className="pl-9 pr-9"
                placeholder="Enter API key"
              />
              <button
                type="button"
                onClick={() => toggleSecret("sms")}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                {showSecrets.sms ? (
                  <EyeOff className="w-4 h-4 text-muted-foreground" />
                ) : (
                  <Eye className="w-4 h-4 text-muted-foreground" />
                )}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="smsApiSecret">Auth Token / API Secret *</Label>
            <div className="relative">
              <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="smsApiSecret"
                type={showSecrets.smsSecret ? "text" : "password"}
                value={smsConfig.apiSecret || ""}
                onChange={(e) => setSMSConfig({ ...smsConfig, apiSecret: e.target.value })}
                className="pl-9 pr-9"
                placeholder="Enter API secret"
              />
              <button
                type="button"
                onClick={() => toggleSecret("smsSecret")}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                {showSecrets.smsSecret ? (
                  <EyeOff className="w-4 h-4 text-muted-foreground" />
                ) : (
                  <Eye className="w-4 h-4 text-muted-foreground" />
                )}
              </button>
            </div>
          </div>

          {smsConfig.provider === "twilio" && (
            <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
              <p className="text-xs text-muted-foreground mb-1">Twilio Setup</p>
              <p className="text-sm text-foreground">
                Find your Account SID and Auth Token in Twilio Console → Account → API Keys & Tokens
              </p>
            </div>
          )}

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => testConnection("sms")}
            >
              <TestTube className="w-4 h-4 mr-2" />
              Test Connection
            </Button>
            <Button className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white">
              <Save className="w-4 h-4 mr-2" />
              Save Configuration
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Payment API */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-purple-500" />
              Payment Gateway API
            </CardTitle>
            <div className="flex items-center gap-2">
              <Switch
                checked={paymentConfig.enabled}
                onCheckedChange={(checked) => setPaymentConfig({ ...paymentConfig, enabled: checked })}
              />
              <Badge
                variant="outline"
                className={
                  paymentConfig.status === "connected"
                    ? "bg-emerald-500/15 text-emerald-500 border-emerald-500/30"
                    : "bg-red-500/15 text-red-500 border-red-500/30"
                }
              >
                {paymentConfig.status === "connected" ? (
                  <>
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    Connected
                  </>
                ) : (
                  <>
                    <XCircle className="w-3 h-3 mr-1" />
                    Disconnected
                  </>
                )}
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="paymentProvider">Payment Provider *</Label>
            <Select
              value={paymentConfig.provider}
              onValueChange={(value) => setPaymentConfig({ ...paymentConfig, provider: value })}
            >
              <SelectTrigger id="paymentProvider">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {paymentProviders.map((provider) => (
                  <SelectItem key={provider.value} value={provider.value}>
                    {provider.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="paymentApiKey">API Key / Secret Key *</Label>
            <div className="relative">
              <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="paymentApiKey"
                type={showSecrets.payment ? "text" : "password"}
                value={paymentConfig.apiKey}
                onChange={(e) => setPaymentConfig({ ...paymentConfig, apiKey: e.target.value })}
                className="pl-9 pr-9"
                placeholder="Enter API key"
              />
              <button
                type="button"
                onClick={() => toggleSecret("payment")}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                {showSecrets.payment ? (
                  <EyeOff className="w-4 h-4 text-muted-foreground" />
                ) : (
                  <Eye className="w-4 h-4 text-muted-foreground" />
                )}
              </button>
            </div>
          </div>

          {paymentConfig.provider === "stripe" && (
            <>
              <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/20">
                <p className="text-xs text-muted-foreground mb-1">Stripe Setup</p>
                <p className="text-sm text-foreground">
                  Use your Secret Key from Stripe Dashboard → Developers → API Keys
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="stripeWebhook">Webhook Secret (Optional)</Label>
                <div className="relative">
                  <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="stripeWebhook"
                    type={showSecrets.stripeWebhook ? "text" : "password"}
                    className="pl-9 pr-9"
                    placeholder="whsec_..."
                  />
                  <button
                    type="button"
                    onClick={() => toggleSecret("stripeWebhook")}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                  >
                    {showSecrets.stripeWebhook ? (
                      <EyeOff className="w-4 h-4 text-muted-foreground" />
                    ) : (
                      <Eye className="w-4 h-4 text-muted-foreground" />
                    )}
                  </button>
                </div>
              </div>
            </>
          )}

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => testConnection("payment")}
            >
              <TestTube className="w-4 h-4 mr-2" />
              Test Connection
            </Button>
            <Button className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white">
              <Save className="w-4 h-4 mr-2" />
              Save Configuration
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
