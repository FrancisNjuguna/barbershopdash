"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import {
  Shield,
  Key,
  Lock,
  Eye,
  EyeOff,
  Save,
  Smartphone,
  Mail,
  CheckCircle2,
} from "lucide-react"

export function SecuritySettings() {
  const [showPasswords, setShowPasswords] = useState<Record<string, boolean>>({})
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true)
  const [sessionTimeout, setSessionTimeout] = useState(30)

  const togglePassword = (field: string) => {
    setShowPasswords({ ...showPasswords, [field]: !showPasswords[field] })
  }

  return (
    <div className="space-y-5">
      {/* Password Change */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="w-5 h-5 text-emerald-500" />
            Change Password
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="currentPassword">Current Password *</Label>
            <div className="relative">
              <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="currentPassword"
                type={showPasswords.current ? "text" : "password"}
                className="pl-9 pr-9"
                placeholder="Enter current password"
              />
              <button
                type="button"
                onClick={() => togglePassword("current")}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                {showPasswords.current ? (
                  <EyeOff className="w-4 h-4 text-muted-foreground" />
                ) : (
                  <Eye className="w-4 h-4 text-muted-foreground" />
                )}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="newPassword">New Password *</Label>
            <div className="relative">
              <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="newPassword"
                type={showPasswords.new ? "text" : "password"}
                className="pl-9 pr-9"
                placeholder="Enter new password"
              />
              <button
                type="button"
                onClick={() => togglePassword("new")}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                {showPasswords.new ? (
                  <EyeOff className="w-4 h-4 text-muted-foreground" />
                ) : (
                  <Eye className="w-4 h-4 text-muted-foreground" />
                )}
              </button>
            </div>
            <p className="text-xs text-muted-foreground">Must be at least 8 characters with uppercase, lowercase, and numbers</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm New Password *</Label>
            <div className="relative">
              <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="confirmPassword"
                type={showPasswords.confirm ? "text" : "password"}
                className="pl-9 pr-9"
                placeholder="Confirm new password"
              />
              <button
                type="button"
                onClick={() => togglePassword("confirm")}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                {showPasswords.confirm ? (
                  <EyeOff className="w-4 h-4 text-muted-foreground" />
                ) : (
                  <Eye className="w-4 h-4 text-muted-foreground" />
                )}
              </button>
            </div>
          </div>

          <Button className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white">
            <Save className="w-4 h-4 mr-2" />
            Update Password
          </Button>
        </CardContent>
      </Card>

      {/* Two-Factor Authentication */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-blue-500" />
              Two-Factor Authentication
            </CardTitle>
            <Switch
              checked={twoFactorEnabled}
              onCheckedChange={setTwoFactorEnabled}
            />
          </div>
        </CardHeader>
        <CardContent>
          {twoFactorEnabled ? (
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  <span className="text-sm font-semibold text-foreground">2FA is Enabled</span>
                </div>
                <p className="text-xs text-muted-foreground">Your account is protected with two-factor authentication</p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/20">
                  <div className="flex items-center gap-3">
                    <Smartphone className="w-5 h-5 text-blue-500" />
                    <div>
                      <p className="text-sm font-semibold text-foreground">Authenticator App</p>
                      <p className="text-xs text-muted-foreground">Using Google Authenticator</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="bg-emerald-500/15 text-emerald-500 border-emerald-500/30">
                    Active
                  </Badge>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/20">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-purple-500" />
                    <div>
                      <p className="text-sm font-semibold text-foreground">Email Backup</p>
                      <p className="text-xs text-muted-foreground">james@trimz.com</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="bg-emerald-500/15 text-emerald-500 border-emerald-500/30">
                    Active
                  </Badge>
                </div>
              </div>

              <Button variant="outline" className="w-full">
                Manage 2FA Settings
              </Button>
            </div>
          ) : (
            <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
              <p className="text-sm text-foreground mb-3">Enable two-factor authentication to add an extra layer of security to your account.</p>
              <Button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white">
                Enable 2FA
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Session Management */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-purple-500" />
            Session & Security
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/20">
            <div>
              <Label className="text-sm font-semibold">Session Timeout (minutes)</Label>
              <p className="text-xs text-muted-foreground">Automatically log out after inactivity</p>
            </div>
            <Input
              type="number"
              min="5"
              max="1440"
              value={sessionTimeout}
              onChange={(e) => setSessionTimeout(parseInt(e.target.value) || 30)}
              className="w-24"
            />
          </div>

          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/20">
            <div>
              <Label className="text-sm font-semibold">Require Password for Sensitive Actions</Label>
              <p className="text-xs text-muted-foreground">Confirm password before critical operations</p>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/20">
            <div>
              <Label className="text-sm font-semibold">Login Notifications</Label>
              <p className="text-xs text-muted-foreground">Get notified of new login attempts</p>
            </div>
            <Switch defaultChecked />
          </div>

          <Button className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white">
            <Save className="w-4 h-4 mr-2" />
            Save Security Settings
          </Button>
        </CardContent>
      </Card>

      {/* Active Sessions */}
      <Card>
        <CardHeader>
          <CardTitle>Active Sessions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/20">
              <div>
                <p className="text-sm font-semibold text-foreground">Current Session</p>
                <p className="text-xs text-muted-foreground">Windows • Chrome • New York, USA</p>
                <p className="text-xs text-muted-foreground mt-1">Last active: Just now</p>
              </div>
              <Badge variant="outline" className="bg-emerald-500/15 text-emerald-500 border-emerald-500/30">
                Active
              </Badge>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/20">
              <div>
                <p className="text-sm font-semibold text-foreground">iPhone 13 Pro</p>
                <p className="text-xs text-muted-foreground">Safari • New York, USA</p>
                <p className="text-xs text-muted-foreground mt-1">Last active: 2 hours ago</p>
              </div>
              <Button variant="outline" size="sm">
                Revoke
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
