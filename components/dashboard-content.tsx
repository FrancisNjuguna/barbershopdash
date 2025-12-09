"use client"

import { StatsCards } from "./stats-cards"
import { AppointmentsTable } from "./appointments-table"
import { RevenueChart } from "./revenue-chart"
import { QuickActions } from "./quick-actions"
import { RecentReviews } from "./recent-reviews"
import { AppointmentsCalendar } from "./appointments-calendar"
import { TodaySummary } from "./today-summary"
import { PerformancePieChart } from "./performance-pie-chart"
import { MultiDimensionalPieChart } from "./multi-dimensional-pie-chart"
import { QualityPieChart } from "./quality-pie-chart"
import { ServiceDistributionChart } from "./service-distribution-chart"

export function DashboardContent() {
  return (
    <div className="space-y-3 relative">
      {/* Mesh/Grid Background Pattern */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />
      
      <div className="relative z-10">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Welcome back, James</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Here's what's happening at Trimz today</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 text-[12px] font-semibold bg-emerald-500/10 text-emerald-600 rounded-full border border-emerald-500/20">
            Shop Open
          </span>
          <span className="px-2 py-1 text-[12px] font-semibold bg-emerald-500/10 text-emerald-500 rounded-full border border-emerald-500/20">
            3 Barbers Active
          </span>
        </div>
      </div>

      <TodaySummary />

      {/* Stats Cards */}
      <div className="mt-5">
        <StatsCards />
      </div>

      <div className="mt-5">
        <QuickActions />
      </div>

      <div className="mt-5 grid grid-cols-12 gap-3">
        <div className="col-span-8">
          <RevenueChart />
        </div>
        <div className="col-span-4">
          <AppointmentsCalendar />
        </div>
      </div>

      {/* Today's Appointments - Full Width */}
      <div className="mt-8">
        <AppointmentsTable />
      </div>

      {/* Analytics Section */}
      <div className="grid grid-cols-12 gap-3">
        <div className="col-span-4">
          <PerformancePieChart />
        </div>
        <div className="col-span-4">
          <MultiDimensionalPieChart />
        </div>
        <div className="col-span-4">
          <QualityPieChart />
        </div>
      </div>

      <div className="grid grid-cols-12 gap-3">
        <div className="col-span-12">
          <ServiceDistributionChart />
        </div>
      </div>

      {/* Reviews section */}
      <div className="grid grid-cols-12 gap-3">
        <div className="col-span-12">
          <RecentReviews />
        </div>
      </div>
      </div>
    </div>
  )
}
