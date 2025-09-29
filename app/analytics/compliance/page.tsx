"use client"

import { Suspense } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  BarChart3, 
  PieChart, 
  Grid3X3,
  Flag,
  FileText,
  TrendingDown
} from "lucide-react"
import { StandardVsNonStandardChart } from "@/components/analytics/hilabs-1- stdvsnonstd"
import { AttributeStateHeatmapChart } from "@/components/analytics/hilabs-3-heatmap"
import { ContractStandardChart } from "@/components/analytics/contract-standard-chart"
import { Sidebar } from "@/components/layout/sidebar"
import { ThemeToggle } from "@/components/theme-toggle"

export default function ClauseCompliancePage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-x-0 -top-40 h-80 bg-[radial-gradient(circle_at_top,_rgba(132,112,255,0.18),_transparent_60%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-36 h-[420px] bg-[radial-gradient(circle_at_top,_rgba(103,191,255,0.12),_transparent_70%)]" />
      <div className="relative z-10 flex min-h-screen overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Header */}
          <header className="flex-shrink-0 px-6 pt-6 pb-4">
            <div className="rounded-3xl border border-indigo-100/60 bg-white/85 shadow-lg shadow-indigo-200/30 backdrop-blur supports-[backdrop-filter]:bg-white/70 dark:border-slate-800/60 dark:bg-slate-900/75">
              <div className="flex flex-wrap items-start justify-between gap-6 px-6 py-5">
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge variant="secondary" className="rounded-full bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-200">
                      CLAUSE COMPLIANCE ANALYSIS
                    </Badge>
                    <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700 dark:bg-amber-500/20 dark:text-amber-200">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-amber-500" />
                      Compliance monitoring active
                    </span>
                    <span className="text-xs text-muted-foreground">Updated {new Date().toLocaleTimeString()}</span>
                  </div>
                  <div className="space-y-2">
                    <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                      Clause Compliance Analysis
                    </h1>
                    <p className="max-w-2xl text-sm text-muted-foreground">
                      Measure contract alignment against standard templates, identify deviations, and explore non-standard clauses by attribute, state, and rule flags.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-3 sm:flex-row sm:items-center">
                  <ThemeToggle />
                </div>
              </div>
            </div>
          </header>

          <div className="flex-1 flex overflow-hidden">
            {/* Main Dashboard Content */}
            <div className="flex-1 space-y-6 overflow-y-auto px-6 pb-10">
              
              {/* Row 1 - KPI Cards (Compliance Snapshot) */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
                <Card className="relative overflow-hidden border border-indigo-100/70 bg-white/85 backdrop-blur-sm shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800/60 dark:bg-slate-900/75">
                  <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-sky-500" />
                  <CardContent className="space-y-3 p-5">
                    <div className="text-sm font-semibold text-indigo-600 dark:text-indigo-300">Total Clauses</div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-foreground">270</span>
                      <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-200">
                        Analyzed
                      </span>
                    </div>
                    <div className="mt-4 space-y-2">
                      <div className="flex items-center justify-between text-[11px] uppercase tracking-wide text-muted-foreground">
                        <span>TN + WA contracts</span>
                        <span>100%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-muted/60">
                        <div className="h-2 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-sky-500" style={{ width: '100%' }} />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="relative overflow-hidden border border-indigo-100/70 bg-white/85 backdrop-blur-sm shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800/60 dark:bg-slate-900/75">
                  <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 via-emerald-500 to-sky-500" />
                  <CardContent className="space-y-3 p-5">
                    <div className="text-sm font-semibold text-emerald-600 dark:text-emerald-300">Standard Clauses</div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-foreground">101</span>
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200">
                        37.4%
                      </span>
                    </div>
                    <div className="mt-4 space-y-2">
                      <div className="flex items-center justify-between text-[11px] uppercase tracking-wide text-muted-foreground">
                        <span>Compliant</span>
                        <span>37.4%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-muted/60">
                        <div className="h-2 rounded-full bg-gradient-to-r from-emerald-400 via-emerald-500 to-sky-500" style={{ width: '37.4%' }} />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="relative overflow-hidden border border-indigo-100/70 bg-white/85 backdrop-blur-sm shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800/60 dark:bg-slate-900/75">
                  <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-red-400 via-red-500 to-rose-500" />
                  <CardContent className="space-y-3 p-5">
                    <div className="text-sm font-semibold text-red-600 dark:text-red-300">Non-Standard Clauses</div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-foreground">169</span>
                      <span className="rounded-full bg-red-100 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide text-red-700 dark:bg-red-500/20 dark:text-red-200">
                        62.6%
                      </span>
                    </div>
                    <div className="mt-4 space-y-2">
                      <div className="flex items-center justify-between text-[11px] uppercase tracking-wide text-muted-foreground">
                        <span>Non-compliant</span>
                        <span>62.6%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-muted/60">
                        <div className="h-2 rounded-full bg-gradient-to-r from-red-400 via-red-500 to-rose-500" style={{ width: '62.6%' }} />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="relative overflow-hidden border border-indigo-100/70 bg-white/85 backdrop-blur-sm shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800/60 dark:bg-slate-900/75">
                  <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-500" />
                  <CardContent className="space-y-3 p-5">
                    <div className="text-sm font-semibold text-purple-600 dark:text-purple-300">Avg Semantic Similarity</div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-foreground">0.625</span>
                      <span className="rounded-full bg-purple-100 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide text-purple-700 dark:bg-purple-500/20 dark:text-purple-200">
                        Moderate
                      </span>
                    </div>
                    <div className="mt-4 space-y-2">
                      <div className="flex items-center justify-between text-[11px] uppercase tracking-wide text-muted-foreground">
                        <span>Template match</span>
                        <span>62.5%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-muted/60">
                        <div className="h-2 rounded-full bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-500" style={{ width: '62.5%' }} />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="relative overflow-hidden border border-indigo-100/70 bg-white/85 backdrop-blur-sm shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800/60 dark:bg-slate-900/75">
                  <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500" />
                  <CardContent className="space-y-3 p-5">
                    <div className="text-sm font-semibold text-amber-600 dark:text-amber-300">Avg Paraphrase Similarity</div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-foreground">0.335</span>
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide text-amber-700 dark:bg-amber-500/20 dark:text-amber-200">
                        Low
                      </span>
                    </div>
                    <div className="mt-4 space-y-2">
                      <div className="flex items-center justify-between text-[11px] uppercase tracking-wide text-muted-foreground">
                        <span>Paraphrase match</span>
                        <span>33.5%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-muted/60">
                        <div className="h-2 rounded-full bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500" style={{ width: '33.5%' }} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Row 2 - Classification Breakdown */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center font-heading">
                      <PieChart className="w-5 h-5 mr-2" />
                      Standard vs Non-Standard Overview
                    </CardTitle>
                    <CardDescription>
                      Quick compliance overview showing standardization split
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Suspense fallback={<div className="h-[300px] bg-muted animate-pulse rounded" />}>
                      <StandardVsNonStandardChart />
                    </Suspense>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center font-heading">
                      <BarChart3 className="w-5 h-5 mr-2" />
                      Classification by Step
                    </CardTitle>
                    <CardDescription>
                      Breakdown by classification method: exact match, semantic, paraphrase, NLI, rule flags
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[300px] p-4">
                      <div className="relative w-full h-full flex items-center justify-center">
                        <svg viewBox="0 0 200 200" className="w-64 h-64">
                          <circle cx="100" cy="100" r="85" fill="none" stroke="#e5e7eb" strokeWidth="2"/>
                          {/* Step 1: Exact Matching - 21.9% */}
                          <circle cx="100" cy="100" r="75" fill="none" stroke="#3b82f6" strokeWidth="25" 
                                  strokeDasharray="103.2 367.6" strokeDashoffset="0" transform="rotate(-90 100 100)"/>
                          {/* Step 2: Semantic Matching - 15.6% */}
                          <circle cx="100" cy="100" r="75" fill="none" stroke="#10b981" strokeWidth="25" 
                                  strokeDasharray="73.4 397.4" strokeDashoffset="-103.2" transform="rotate(-90 100 100)"/>
                          {/* Step 3: Paraphrase Matching - 57.8% */}
                          <circle cx="100" cy="100" r="75" fill="none" stroke="#f59e0b" strokeWidth="25" 
                                  strokeDasharray="272.3 198.5" strokeDashoffset="-176.6" transform="rotate(-90 100 100)"/>
                          {/* Step 4: NIL Matching - 1.5% */}
                          <circle cx="100" cy="100" r="75" fill="none" stroke="#ef4444" strokeWidth="25" 
                                  strokeDasharray="7.1 463.7" strokeDashoffset="-448.9" transform="rotate(-90 100 100)"/>
                          {/* Step 6: Negation/Exception Matching - 3.2% */}
                          <circle cx="100" cy="100" r="75" fill="none" stroke="#8b5cf6" strokeWidth="25" 
                                  strokeDasharray="15.1 455.7" strokeDashoffset="-456" transform="rotate(-90 100 100)"/>
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center">
                            <div className="text-2xl font-bold">270</div>
                            <div className="text-xs text-muted-foreground">Total Clauses</div>
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                            <span>Step 1: Exact Matching</span>
                          </div>
                          <span className="font-medium">21.9%</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-green-500"></div>
                            <span>Step 2: Semantic Matching</span>
                          </div>
                          <span className="font-medium">15.6%</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                            <span>Step 3: Paraphrase Matching</span>
                          </div>
                          <span className="font-medium">57.8%</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500"></div>
                            <span>Step 4: NIL Matching</span>
                          </div>
                          <span className="font-medium">1.5%</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                            <span>Step 6: Negation/Exception</span>
                          </div>
                          <span className="font-medium">3.2%</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Row 3 - Attribute-Level Compliance */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center font-heading">
                      <BarChart3 className="w-5 h-5 mr-2" />
                      Attribute Compliance Breakdown
                    </CardTitle>
                    <CardDescription>
                      Standard vs non-standard by attribute - identifies weak compliance areas
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Suspense fallback={<div className="h-[300px] bg-muted animate-pulse rounded" />}>
                      <ContractStandardChart />
                    </Suspense>
                  </CardContent>
                </Card>

                {/* Right Column - Two Stacked Sections */}
                <div className="space-y-6">
                  {/* Right Top Section */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center font-heading">
                        <TrendingDown className="w-5 h-5 mr-2" />
                        Similarity Distribution by Attribute
                      </CardTitle>
                      <CardDescription>
                        Bar chart showing clause similarity spread for each attribute
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[200px] p-4">
                        <div className="flex items-end justify-center h-40 space-x-4">
                          {/* Attribute 1 - 55.7% */}
                          <div className="flex flex-col items-center w-10">
                            <div className="w-full bg-blue-500 rounded-t-sm transition-all duration-300 hover:bg-blue-600" style={{ height: `${55.7 * 1.2}px` }}></div>
                            <div className="text-xs font-medium mt-2 text-center">
                              <div className="font-semibold">Attr1</div>
                              <div className="text-muted-foreground">55.7%</div>
                            </div>
                          </div>
                          {/* Attribute 2 - 55.7% */}
                          <div className="flex flex-col items-center w-10">
                            <div className="w-full bg-green-500 rounded-t-sm transition-all duration-300 hover:bg-green-600" style={{ height: `${55.7 * 1.2}px` }}></div>
                            <div className="text-xs font-medium mt-2 text-center">
                              <div className="font-semibold">Attr2</div>
                              <div className="text-muted-foreground">55.7%</div>
                            </div>
                          </div>
                          {/* Attribute 3 - 50% */}
                          <div className="flex flex-col items-center w-10">
                            <div className="w-full bg-amber-500 rounded-t-sm transition-all duration-300 hover:bg-amber-600" style={{ height: `${50 * 1.2}px` }}></div>
                            <div className="text-xs font-medium mt-2 text-center">
                              <div className="font-semibold">Attr3</div>
                              <div className="text-muted-foreground">50%</div>
                            </div>
                          </div>
                          {/* Attribute 4 - 6% */}
                          <div className="flex flex-col items-center w-10">
                            <div className="w-full bg-red-500 rounded-t-sm transition-all duration-300 hover:bg-red-600" style={{ height: `${Math.max(6 * 1.2, 12)}px` }}></div>
                            <div className="text-xs font-medium mt-2 text-center">
                              <div className="font-semibold">Attr4</div>
                              <div className="text-muted-foreground">6%</div>
                            </div>
                          </div>
                          {/* Attribute 5 - 10% */}
                          <div className="flex flex-col items-center w-10">
                            <div className="w-full bg-purple-500 rounded-t-sm transition-all duration-300 hover:bg-purple-600" style={{ height: `${Math.max(10 * 1.2, 15)}px` }}></div>
                            <div className="text-xs font-medium mt-2 text-center">
                              <div className="font-semibold">Attr5</div>
                              <div className="text-muted-foreground">10%</div>
                            </div>
                          </div>
                        </div>
                        <div className="mt-2 text-xs text-muted-foreground text-center">
                          Similarity percentages by attribute type
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Right Bottom Section */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center font-heading">
                        <Flag className="w-5 h-5 mr-2" />
                        Most Common Rule Flags
                      </CardTitle>
                      <CardDescription>
                        Horizontal bar chart of flagged terms and compliance risks
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[200px] p-4">
                        <div className="space-y-3">
                          {/* methodology_shift - 5 occurrences */}
                          <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span className="font-medium">methodology_shift</span>
                              <span className="text-muted-foreground">5</span>
                            </div>
                            <div className="w-full bg-muted rounded-full h-2">
                              <div className="bg-red-500 h-2 rounded-full transition-all duration-300" style={{ width: '100%' }}></div>
                            </div>
                          </div>
                          
                          {/* notwithstanding - 3 occurrences */}
                          <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span className="font-medium">notwithstanding</span>
                              <span className="text-muted-foreground">3</span>
                            </div>
                            <div className="w-full bg-muted rounded-full h-2">
                              <div className="bg-orange-500 h-2 rounded-full transition-all duration-300" style={{ width: '60%' }}></div>
                            </div>
                          </div>
                          
                          {/* sole discretion - 3 occurrences */}
                          <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span className="font-medium">sole discretion</span>
                              <span className="text-muted-foreground">3</span>
                            </div>
                            <div className="w-full bg-muted rounded-full h-2">
                              <div className="bg-amber-500 h-2 rounded-full transition-all duration-300" style={{ width: '60%' }}></div>
                            </div>
                          </div>
                          
                          {/* unless - 1 occurrence */}
                          <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span className="font-medium">unless</span>
                              <span className="text-muted-foreground">1</span>
                            </div>
                            <div className="w-full bg-muted rounded-full h-2">
                              <div className="bg-blue-500 h-2 rounded-full transition-all duration-300" style={{ width: '20%' }}></div>
                            </div>
                          </div>
                        </div>
                        <div className="mt-4 text-xs text-muted-foreground text-center">
                          Flagged terms and compliance risk indicators
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Compliance Insights */}
              <Card className="relative overflow-hidden border border-red-200/60 bg-gradient-to-r from-red-50 via-orange-50 to-amber-50 dark:border-slate-800/60 dark:from-red-900/40 dark:via-slate-900/60 dark:to-amber-900/40">
                <span className="absolute right-6 top-6 h-14 w-14 rounded-full bg-gradient-to-br from-red-200 via-orange-200 to-amber-200 opacity-60 blur-xl dark:from-red-600/40 dark:via-orange-600/40 dark:to-amber-600/40" />
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-3 flex items-center">
                        <AlertTriangle className="w-5 h-5 mr-2 text-red-600 dark:text-red-300" />
                        Compliance Analysis & Risk Assessment
                      </h3>
                      <div className="prose prose-sm text-muted-foreground mb-4 max-w-none">
                        <p className="mb-2">
                          <strong className="text-foreground">Attr4 and Attr5</strong> show critically low compliance rates at <strong className="text-foreground">6% and 10%</strong> respectively, 
                          indicating systematic template deviations requiring immediate attention.
                        </p>
                        <ul className="list-disc list-inside space-y-1 text-sm">
                          <li><strong className="text-foreground">WA contracts</strong> align less with standards (<strong className="text-foreground">31.1%</strong>) compared to TN (<strong className="text-foreground">43.7%</strong>)</li>
                          <li>Top flagged issues involve <strong className="text-foreground">Medicare methodology shifts</strong> and <strong className="text-foreground">discretionary clauses</strong></li>
                          <li>Paraphrase similarity averaging <strong className="text-foreground">0.335</strong> suggests significant linguistic variation from templates</li>
                          <li>Classification failures in <strong className="text-foreground">Step3 (57.8%)</strong> indicate need for template refinement</li>
                        </ul>
                        <p className="mt-3 text-sm">
                          Priority actions: Review Attr4/5 templates, standardize WA contract language, and address <strong className="text-foreground">12 flagged rule violations</strong> 
                          across <strong className="text-foreground">169 non-compliant clauses</strong>.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
