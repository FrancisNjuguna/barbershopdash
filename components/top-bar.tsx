"use client"

import { useState, useEffect } from "react"
import { Bell, Search, Plus, ChevronDown, Wifi, Activity, Settings, HelpCircle, Sparkles, Maximize2, User, LogOut, CreditCard, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Image from "next/image"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu"

export function TopBar() {
  const [isFullscreen, setIsFullscreen] = useState(false)

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement)
    }
    document.addEventListener("fullscreenchange", handleFullscreenChange)
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange)
  }, [])

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
    } else {
      document.exitFullscreen()
    }
  }

  return (
    <header className="h-14 border-b border-border/40 bg-card/70 backdrop-blur-sm flex items-center justify-between px-5">
      <div className="flex items-center gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search clients, appointments..."
            className="w-72 h-9 pl-9 pr-16 text-[15px] bg-secondary/50 border-0 focus-visible:ring-gold/30"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground font-medium">
            ⌘ + K
          </span>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-500/10 border border-green-500/20">
          <Wifi className="w-3 h-3 text-green-500" />
          <span className="text-[13px] font-medium text-green-600">Live</span>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gold/10 border border-gold/20">
          <Sparkles className="w-3 h-3 text-gold" />
          <span className="text-[13px] font-medium text-gold">Premium</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button
          size="sm"
          className="h-8 px-3 text-[15px] bg-gradient-to-r from-gold to-gold-dark hover:opacity-90 text-white gap-1.5 shadow-lg shadow-gold/20 font-semibold"
        >
          <Plus className="w-3.5 h-3.5" />
          New Booking
        </Button>

        <button className="relative p-1.5 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
          <HelpCircle className="w-4 h-4 text-foreground/60" />
        </button>

        <button className="relative p-1.5 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
          <Activity className="w-4 h-4 text-foreground/60" />
        </button>

        <button className="relative p-1.5 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
          <Bell className="w-4 h-4 text-foreground/60" />
          <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-gold rounded-full" />
        </button>

        <button className="relative p-1.5 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
          <Settings className="w-4 h-4 text-foreground/60" />
        </button>

        <button
          onClick={toggleFullscreen}
          className="relative p-1.5 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
          title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
        >
          <Maximize2 className="w-4 h-4 text-foreground/60" />
        </button>

        <div className="w-px h-6 bg-border mx-1" />

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-secondary/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gold/20">
              <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center shrink-0 ring-2 ring-gold/20 hover:ring-gold/40 transition-all">
                <Image
                  src="/team-s-1.jpg"
                  alt="Profile"
                  width={32}
                  height={32}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-left hidden lg:block">
                <p className="text-[15px] font-semibold">James Davis</p>
                <p className="text-[13px] text-muted-foreground">Owner</p>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 p-2 bg-card/95 backdrop-blur-sm border-border/50 shadow-xl">
            <DropdownMenuLabel className="p-0 mb-2">
              <div className="flex items-center gap-3 px-2 py-2 rounded-lg bg-gradient-to-br from-gold/10 to-gold-dark/10 border border-gold/20">
                <div className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-gold/30">
                  <Image
                    src="/team-s-1.jpg"
                    alt="Profile"
                    width={40}
                    height={40}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">James Davis</p>
                  <p className="text-xs text-muted-foreground truncate">james@trimz.com</p>
                </div>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="my-2" />
            <DropdownMenuItem className="cursor-pointer rounded-md px-3 py-2.5 gap-3 hover:bg-gold/10 focus:bg-gold/10">
              <User className="w-4 h-4 text-muted-foreground" />
              <span>Profile Settings</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer rounded-md px-3 py-2.5 gap-3 hover:bg-gold/10 focus:bg-gold/10">
              <CreditCard className="w-4 h-4 text-muted-foreground" />
              <span>Billing & Plans</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer rounded-md px-3 py-2.5 gap-3 hover:bg-gold/10 focus:bg-gold/10">
              <Shield className="w-4 h-4 text-muted-foreground" />
              <span>Privacy & Security</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator className="my-2" />
            <DropdownMenuItem className="cursor-pointer rounded-md px-3 py-2.5 gap-3 text-destructive hover:bg-destructive/10 focus:bg-destructive/10 focus:text-destructive">
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
