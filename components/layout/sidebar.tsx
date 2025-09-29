"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Activity,
  AlertTriangle,
  FileX,
  Copy,
  FileText,
  Phone,
  CheckCircle,
  XCircle,
  MapPin,
  ChevronLeft,
  ChevronRight,
  BarChart3,
  Bot,
  Settings,
  Upload,
  Home,
  Users,
  FileSearch,
  Layers,
  Shield,
  Tags,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface ProcessedData {
  clusters: Record<
    string,
    {
      members: number[]
      representative: number
    }
  >
  summary: {
    total_records: number
    candidate_pairs: number
    duplicate_pairs: number
    unique_involved: number
    ca_state: number
    clusters: number
    compliance_rate: number
    data_quality_score: number
    expired_licenses: number
    final_records: number
    formatting_issues: number
    missing_npi: number
    ny_state: number
    outliers_removed: number
    providers_available: number
  }
}

interface SidebarProps {
  className?: string
}

export function Sidebar({ className }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false)
  const [processedData, setProcessedData] = useState<ProcessedData | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const storedData = localStorage.getItem("processedData")
    if (storedData) {
      try {
        setProcessedData(JSON.parse(storedData))
      } catch (error) {
        console.error("Failed to parse stored data:", error)
      }
    }
  }, [])

  const navigationLinks = [
    { href: "/analytics", label: "Analytics Dashboard", icon: BarChart3 },
    { href: "/analytics/compliance", label: "Compliance Analysis", icon: CheckCircle },
    { href: "/analytics/explorer", label: "Clause & Similarity Explorer", icon: FileSearch },
    { href: "/analytics/ai-chat", label: "AI Assistant", icon: Bot },
  ]

  // Contract Metrics moved to trash - these pages are no longer active

  const networkAdequacy = [
    { label: "CMS Compliance", status: "success", icon: CheckCircle },
    { label: "State Requirements", count: 2, status: "warning", icon: XCircle },
  ]

  const geographicFilter = [
    {
      state: "Tennessee (TN)",
      clauses: [
        { type: "Standard Clauses", count: 59 },
        { type: "Non-Standard Clauses", count: 111 }
      ]
    },
    {
      state: "Washington (WA)",
      clauses: [
        { type: "Standard Clauses", count: 42 },
        { type: "Non-Standard Clauses", count: 128 }
      ]
    },
  ]

  return (
    <div
      className={cn(
        "flex flex-col h-screen bg-card border-r transition-all duration-300",
        collapsed ? "w-16" : "w-64",
        className,
      )}
    >
      {/* Header */}
      <div className="p-4 border-b">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-heading font-bold text-lg">HiLabs</span>
            </div>
          )}
          <Button variant="ghost" size="sm" onClick={() => setCollapsed(!collapsed)} className="h-8 w-8 p-0">
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Navigation */}
        <div>
          {!collapsed && (
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              Navigation
            </h3>
          )}
          <div className="space-y-1">
            {navigationLinks.map((link, index) => (
              <Link key={index} href={link.href}>
                <div
                  className={cn(
                    "flex items-center space-x-3 p-2 rounded-lg transition-colors cursor-pointer",
                    pathname === link.href
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-muted/50"
                  )}
                >
                  <link.icon className="h-4 w-4" />
                  {!collapsed && <span className="text-sm font-medium">{link.label}</span>}
                </div>
              </Link>
            ))}
          </div>
        </div>

        <Separator />

        {/* Contract Metrics section removed - pages moved to trash */}

        {/* Geographic Filter */}
        <div>
          {!collapsed && (
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              Geographic Filter
            </h3>
          )}
          <div className="space-y-3">
            {geographicFilter.map((stateItem, stateIndex) => (
              <div key={stateIndex} className="space-y-2">
                {!collapsed && (
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <h4 className="text-sm font-semibold text-muted-foreground">{stateItem.state}</h4>
                  </div>
                )}
                <div className="space-y-1 ml-6">
                  {stateItem.clauses.map((clause, clauseIndex) => (
                    <div
                      key={clauseIndex}
                      className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                    >
                      {!collapsed && (
                        <>
                          <span className="text-xs font-medium">{clause.type}</span>
                          <span className={`text-xs px-3 py-1.5 rounded-full font-semibold shadow-sm border transition-all duration-200 hover:shadow-md ${
                            clause.type.includes('Standard') 
                              ? 'bg-emerald-100 text-emerald-700 border-emerald-200 hover:bg-emerald-100' 
                              : 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
                          }`}>
                            {clause.count}
                          </span>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
