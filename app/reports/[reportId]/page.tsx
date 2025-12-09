import { DashboardLayout } from "@/components/dashboard-layout"
import { RevenueSummaryReport } from "@/components/revenue-summary-report"
import { ClientAnalyticsReport } from "@/components/client-analytics-report"
import { ServicePerformanceReport } from "@/components/service-performance-report"
import { InventoryReport } from "@/components/inventory-report"
import { GrowthMetricsReport } from "@/components/growth-metrics-report"
import { AppointmentTrendsReport } from "@/components/appointment-trends-report"
import { StaffPerformanceReport } from "@/components/staff-performance-report"
import { TimeAnalysisReport } from "@/components/time-analysis-report"

export default async function ReportPage({ params }: { params: Promise<{ reportId: string }> }) {
  // Map report slugs to components
  const reportComponents: Record<string, React.ComponentType> = {
    "revenue-summary": RevenueSummaryReport,
    "client-analytics": ClientAnalyticsReport,
    "service-performance": ServicePerformanceReport,
    "inventory-report": InventoryReport,
    "growth-metrics": GrowthMetricsReport,
    "appointment-trends": AppointmentTrendsReport,
    "staff-performance": StaffPerformanceReport,
    "time-analysis": TimeAnalysisReport,
    // Add more report components here as they're created
  }

  const { reportId } = await params
  const ReportComponent = reportComponents[reportId] || RevenueSummaryReport

  return (
    <DashboardLayout>
      <ReportComponent />
    </DashboardLayout>
  )
}
