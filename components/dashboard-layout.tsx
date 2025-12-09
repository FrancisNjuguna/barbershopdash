"use client"

import type React from "react"

import { useState } from "react"
import { Sidebar } from "./sidebar"
import { TopBar } from "./top-bar"

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar />
        <main className="flex-1 overflow-auto relative">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-32 -right-32 w-[600px] h-[600px] bg-gold/5 rounded-full blur-3xl" />
            <div className="absolute top-1/3 -left-32 w-[400px] h-[400px] bg-gold/4 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-[450px] h-[450px] bg-gold-light/4 rounded-full blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gold/3 rounded-full blur-[100px]" />
          </div>
          <div className="relative z-10 p-6">{children}</div>
        </main>
      </div>
    </div>
  )
}
