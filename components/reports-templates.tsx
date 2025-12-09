"use client"

import {
  DollarSign,
  Users,
  Scissors,
  Package,
  TrendingUp,
  Calendar,
  Star,
  Clock,
  FileText,
  ArrowRight,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useRouter } from "next/navigation"

const reportTypes = [
  { key: "all", label: "All Reports" },
  { key: "financial", label: "Financial" },
  { key: "operations", label: "Operations" },
  { key: "clients", label: "Clients" },
  { key: "staff", label: "Staff" },
]

const templates = [
  {
    id: 1,
    name: "Revenue Summary",
    description: "Complete financial overview with profit margins",
    icon: DollarSign,
    type: "financial",
    color: "emerald",
    popular: true,
    slug: "revenue-summary",
  },
  {
    id: 2,
    name: "Client Analytics",
    description: "Retention rates, demographics, and preferences",
    icon: Users,
    type: "clients",
    color: "blue",
    popular: true,
    slug: "client-analytics",
  },
  {
    id: 3,
    name: "Service Performance",
    description: "Most popular services and booking trends",
    icon: Scissors,
    type: "operations",
    color: "purple",
    popular: false,
    slug: "service-performance",
  },
  {
    id: 4,
    name: "Inventory Report",
    description: "Stock levels, usage patterns, and reorder alerts",
    icon: Package,
    type: "operations",
    color: "orange",
    popular: false,
    slug: "inventory-report",
  },
  {
    id: 5,
    name: "Growth Metrics",
    description: "Month-over-month growth and projections",
    icon: TrendingUp,
    type: "financial",
    color: "pink",
    popular: true,
    slug: "growth-metrics",
  },
  {
    id: 6,
    name: "Appointment Trends",
    description: "Booking patterns, peak hours, and no-shows",
    icon: Calendar,
    type: "operations",
    color: "cyan",
    popular: false,
    slug: "appointment-trends",
  },
  {
    id: 7,
    name: "Staff Performance",
    description: "Individual metrics, ratings, and efficiency",
    icon: Star,
    type: "staff",
    color: "yellow",
    popular: false,
    slug: "staff-performance",
  },
  {
    id: 8,
    name: "Time Analysis",
    description: "Service duration and scheduling efficiency",
    icon: Clock,
    type: "operations",
    color: "indigo",
    popular: false,
    slug: "time-analysis",
  },
]

const colorMap: Record<string, { bg: string; text: string; gradient: string }> = {
  emerald: { bg: "bg-emerald-500/10", text: "text-emerald-600", gradient: "from-emerald-400 to-emerald-600" },
  blue: { bg: "bg-blue-500/10", text: "text-blue-600", gradient: "from-blue-400 to-blue-600" },
  purple: { bg: "bg-purple-500/10", text: "text-purple-600", gradient: "from-purple-400 to-purple-600" },
  orange: { bg: "bg-orange-500/10", text: "text-orange-600", gradient: "from-orange-400 to-orange-600" },
  pink: { bg: "bg-pink-500/10", text: "text-pink-600", gradient: "from-pink-400 to-pink-600" },
  cyan: { bg: "bg-cyan-500/10", text: "text-cyan-600", gradient: "from-cyan-400 to-cyan-600" },
  yellow: { bg: "bg-yellow-500/10", text: "text-yellow-600", gradient: "from-yellow-400 to-yellow-600" },
  indigo: { bg: "bg-indigo-500/10", text: "text-indigo-600", gradient: "from-indigo-400 to-indigo-600" },
}

interface ReportsTemplatesProps {
  selectedType: string
  onTypeChange: (type: string) => void
}

export function ReportsTemplates({ selectedType, onTypeChange }: ReportsTemplatesProps) {
  const router = useRouter()
  const filteredTemplates = selectedType === "all" ? templates : templates.filter((t) => t.type === selectedType)

  const handleGenerate = (template: typeof templates[0]) => {
    router.push(`/reports/${template.slug}`)
  }

  return (
    <div className="relative overflow-hidden rounded-xl border border-border/40 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-xl">
      <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-white/20" />

      <div className="relative z-10 p-5">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-600/10">
              <FileText className="w-4 h-4 text-emerald-600" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">Report Templates</h3>
              <p className="text-[10px] text-muted-foreground">Choose a template to generate</p>
            </div>
          </div>

          <div className="flex items-center border border-border/50 rounded-lg overflow-hidden bg-card/50">
            {reportTypes.map((type) => (
              <button
                key={type.key}
                onClick={() => onTypeChange(type.key)}
                className={cn(
                  "px-3 py-1.5 text-xs font-medium transition-all",
                  selectedType === type.key
                    ? "bg-emerald-500 text-white"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
                )}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4">
          {filteredTemplates.map((template) => {
            const colors = colorMap[template.color]
            return (
              <div
                key={template.id}
                className="group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-br from-white/50 to-white/30 p-4 hover:border-emerald-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/5 cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />

                {template.popular && (
                  <div className="absolute top-2 right-2 text-[9px] font-semibold px-1.5 py-0.5 rounded-full bg-emerald-500 text-white">
                    Popular
                  </div>
                )}

                <div className="relative z-10">
                  <div
                    className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center mb-3 bg-gradient-to-br",
                      colors.gradient,
                    )}
                  >
                    <template.icon className="w-5 h-5 text-white" />
                  </div>

                  <h4 className="text-sm font-semibold text-foreground mb-1">{template.name}</h4>
                  <p className="text-[11px] text-muted-foreground leading-relaxed mb-3">{template.description}</p>

                  <button 
                    onClick={() => handleGenerate(template)}
                    className="flex items-center gap-1 text-xs font-medium text-emerald-600 group-hover:text-emerald-700 transition-colors"
                  >
                    Generate <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
    </div>
  )
}
