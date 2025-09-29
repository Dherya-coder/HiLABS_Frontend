"use client"

import { Suspense, useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  Clock, 
  FileText, 
  Layers, 
  Hash, 
  Database, 
  AlertTriangle,
  Search,
  BarChart3
} from "lucide-react"
import { ChunkSizeHistogramChart } from "@/components/analytics/hilabs-2-chunksize histogram"
import { Sidebar } from "@/components/layout/sidebar"
import { ThemeToggle } from "@/components/theme-toggle"

interface ParsingMetrics {
  avg_parsing_time_sec: number
  avg_ocr_pages_per_pdf: number
  avg_chunks_per_pdf: number
  avg_tokens_per_chunk: number
  total_chunks: number
  total_pdfs: number
  total_embeddings: number
  embedding_coverage_pct: number
  avg_embedding_latency_ms: number
  embedding_outlier_count: number
  redaction_count: number
  redaction_density: number
  timestamp: string
}

interface SimilarClause {
  chunk_id: string
  contract_id: string
  similarity: number
  preview_text: string
}

export default function ClauseExplorerPage() {
  const [metrics, setMetrics] = useState<ParsingMetrics | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [searchAttribute, setSearchAttribute] = useState("all")
  const [searchResults, setSearchResults] = useState<SimilarClause[]>([])
  const [searching, setSearching] = useState(false)

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const response = await fetch('/api/metrics/parsing-embedding-summary')
        if (!response.ok) throw new Error('Failed to fetch metrics')
        const data = await response.json()
        setMetrics(data)
      } catch (error) {
        console.error("Failed to fetch metrics:", error)
        // Fallback to mock data
        const mockMetrics: ParsingMetrics = {
          avg_parsing_time_sec: 17.1,
          avg_ocr_pages_per_pdf: 6.5,
          avg_chunks_per_pdf: 48.2,
          avg_tokens_per_chunk: 142.3,
          total_chunks: 967,
          total_pdfs: 12,
          total_embeddings: 3936,
          embedding_coverage_pct: 99.3,
          avg_embedding_latency_ms: 520.4,
          embedding_outlier_count: 7,
          redaction_count: 16,
          redaction_density: 0.059,
          timestamp: new Date().toISOString()
        }
        setMetrics(mockMetrics)
      } finally {
        setLoading(false)
      }
    }

    fetchMetrics()
  }, [])

  const handleSearch = async () => {
    if (!searchQuery.trim()) return
    
    setSearching(true)
    try {
      const params = new URLSearchParams({
        query: searchQuery,
        attribute: searchAttribute
      })
      
      const response = await fetch(`/api/search/similarity?${params}`)
      if (!response.ok) throw new Error('Search failed')
      
      const data = await response.json()
      setSearchResults(data.results || [])
    } catch (error) {
      console.error("Search failed:", error)
      // Fallback to mock results
      const mockResults: SimilarClause[] = [
        {
          chunk_id: "chunk_001",
          contract_id: "TN_contract_01",
          similarity: 0.94,
          preview_text: "Provider shall maintain adequate professional liability insurance coverage..."
        },
        {
          chunk_id: "chunk_045",
          contract_id: "WA_contract_03",
          similarity: 0.87,
          preview_text: "The healthcare provider must ensure compliance with all applicable regulations..."
        },
        {
          chunk_id: "chunk_123",
          contract_id: "TN_contract_05",
          similarity: 0.82,
          preview_text: "Medicare reimbursement rates shall be applied according to current guidelines..."
        }
      ]
      setSearchResults(mockResults)
    } finally {
      setSearching(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading metrics...</p>
        </div>
      </div>
    )
  }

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
                    <Badge variant="secondary" className="rounded-full bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-200">
                      CLAUSE & SIMILARITY EXPLORER
                    </Badge>
                    <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700 dark:bg-green-500/20 dark:text-green-200">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
                      Parsing & embedding active
                    </span>
                    <span className="text-xs text-muted-foreground">Updated {new Date().toLocaleTimeString()}</span>
                  </div>
                  <div className="space-y-2">
                    <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                      Clause & Similarity Explorer
                    </h1>
                    <p className="max-w-2xl text-sm text-muted-foreground">
                      Parsing health, embedding coverage, and quick clause search across all contract documents.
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
              
              {/* KPI Row - Parsing & Embedding Metrics */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-6">
                <Card className="relative overflow-hidden border border-indigo-100/70 bg-white/85 backdrop-blur-sm shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800/60 dark:bg-slate-900/75">
                  <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-indigo-500" />
                  <CardContent className="space-y-3 p-4">
                    <div className="text-xs font-semibold text-blue-600 dark:text-blue-300">Avg Parsing Time</div>
                    <div className="flex items-baseline gap-2">
                      <Clock className="w-4 h-4 text-blue-500" />
                      <span className="text-xl font-bold text-foreground">{metrics?.avg_parsing_time_sec}s</span>
                    </div>
                    <div className="text-xs text-muted-foreground">Per PDF</div>
                  </CardContent>
                </Card>

                <Card className="relative overflow-hidden border border-indigo-100/70 bg-white/85 backdrop-blur-sm shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800/60 dark:bg-slate-900/75">
                  <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500" />
                  <CardContent className="space-y-3 p-4">
                    <div className="text-xs font-semibold text-green-600 dark:text-green-300">Avg OCR Pages</div>
                    <div className="flex items-baseline gap-2">
                      <FileText className="w-4 h-4 text-green-500" />
                      <span className="text-xl font-bold text-foreground">{metrics?.avg_ocr_pages_per_pdf}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">Per PDF</div>
                  </CardContent>
                </Card>

                <Card className="relative overflow-hidden border border-indigo-100/70 bg-white/85 backdrop-blur-sm shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800/60 dark:bg-slate-900/75">
                  <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-purple-500 via-violet-500 to-indigo-500" />
                  <CardContent className="space-y-3 p-4">
                    <div className="text-xs font-semibold text-purple-600 dark:text-purple-300">Avg Chunks</div>
                    <div className="flex items-baseline gap-2">
                      <Layers className="w-4 h-4 text-purple-500" />
                      <span className="text-xl font-bold text-foreground">{metrics?.avg_chunks_per_pdf}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">Per PDF</div>
                  </CardContent>
                </Card>

                <Card className="relative overflow-hidden border border-indigo-100/70 bg-white/85 backdrop-blur-sm shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800/60 dark:bg-slate-900/75">
                  <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500" />
                  <CardContent className="space-y-3 p-4">
                    <div className="text-xs font-semibold text-orange-600 dark:text-orange-300">Avg Tokens</div>
                    <div className="flex items-baseline gap-2">
                      <Hash className="w-4 h-4 text-orange-500" />
                      <span className="text-xl font-bold text-foreground">{metrics?.avg_tokens_per_chunk}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">Per Chunk</div>
                  </CardContent>
                </Card>

                <Card className="relative overflow-hidden border border-indigo-100/70 bg-white/85 backdrop-blur-sm shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800/60 dark:bg-slate-900/75">
                  <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-500" />
                  <CardContent className="space-y-3 p-4">
                    <div className="text-xs font-semibold text-cyan-600 dark:text-cyan-300">Total Embeddings</div>
                    <div className="flex items-baseline gap-2">
                      <Database className="w-4 h-4 text-cyan-500" />
                      <span className="text-xl font-bold text-foreground">{metrics?.total_embeddings}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {metrics?.embedding_coverage_pct}% coverage
                    </div>
                  </CardContent>
                </Card>

                <Card className="relative overflow-hidden border border-indigo-100/70 bg-white/85 backdrop-blur-sm shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800/60 dark:bg-slate-900/75">
                  <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-red-500 via-rose-500 to-pink-500" />
                  <CardContent className="space-y-3 p-4">
                    <div className="text-xs font-semibold text-red-600 dark:text-red-300">Redaction Density</div>
                    <div className="flex items-baseline gap-2">
                      <AlertTriangle className="w-4 h-4 text-red-500" />
                      <span className="text-xl font-bold text-foreground">{metrics?.redaction_density?.toFixed(3)}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">Per clause</div>
                  </CardContent>
                </Card>
              </div>

              {/* Chart Section - Compact */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center font-heading">
                      <BarChart3 className="w-5 h-5 mr-2" />
                      Chunk Token Lengths
                    </CardTitle>
                    <CardDescription>
                      Distribution of token counts across all contract chunks
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Suspense fallback={<div className="h-[300px] bg-muted animate-pulse rounded" />}>
                      <ChunkSizeHistogramChart />
                    </Suspense>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center font-heading">
                      <Clock className="w-5 h-5 mr-2" />
                      Processing Time by Contract
                    </CardTitle>
                    <CardDescription>
                      Parsing and processing timeline across contracts
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[300px] p-4">
                      <div className="space-y-3 h-full">
                        {/* TN_Standard_Template_Redacted.md - 21.76s */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="font-medium">TN_Standard_Template_Redacted.md</span>
                            <span className="text-muted-foreground">21.76s</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div className="bg-blue-500 h-2 rounded-full transition-all duration-300" style={{ width: '100%' }}></div>
                          </div>
                        </div>
                        
                        {/* TN_Contract5_Redacted.md - 21.05s */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="font-medium">TN_Contract5_Redacted.md</span>
                            <span className="text-muted-foreground">21.05s</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div className="bg-green-500 h-2 rounded-full transition-all duration-300" style={{ width: '96.7%' }}></div>
                          </div>
                        </div>
                        
                        {/* WA_4_Redacted.md - 18.87s */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="font-medium">WA_4_Redacted.md</span>
                            <span className="text-muted-foreground">18.87s</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div className="bg-purple-500 h-2 rounded-full transition-all duration-300" style={{ width: '86.7%' }}></div>
                          </div>
                        </div>
                        
                        {/* TN_Contract1_Redacted.md - 17.24s */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="font-medium">TN_Contract1_Redacted.md</span>
                            <span className="text-muted-foreground">17.24s</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div className="bg-orange-500 h-2 rounded-full transition-all duration-300" style={{ width: '79.2%' }}></div>
                          </div>
                        </div>
                        
                        {/* TN_Contract3_Redacted.md - 15.39s */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="font-medium">TN_Contract3_Redacted.md</span>
                            <span className="text-muted-foreground">15.39s</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div className="bg-cyan-500 h-2 rounded-full transition-all duration-300" style={{ width: '70.7%' }}></div>
                          </div>
                        </div>
                        
                        {/* WA_5_Redacted.md - 15.46s */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="font-medium">WA_5_Redacted.md</span>
                            <span className="text-muted-foreground">15.46s</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div className="bg-indigo-500 h-2 rounded-full transition-all duration-300" style={{ width: '71.1%' }}></div>
                          </div>
                        </div>
                        
                        {/* TN_Contract4_Redacted.md - 15.27s */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="font-medium">TN_Contract4_Redacted.md</span>
                            <span className="text-muted-foreground">15.27s</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div className="bg-teal-500 h-2 rounded-full transition-all duration-300" style={{ width: '70.2%' }}></div>
                          </div>
                        </div>
                        
                        {/* WA_3_Redacted.md - 14.55s */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="font-medium">WA_3_Redacted.md</span>
                            <span className="text-muted-foreground">14.55s</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div className="bg-pink-500 h-2 rounded-full transition-all duration-300" style={{ width: '66.9%' }}></div>
                          </div>
                        </div>
                        
                        {/* WA_Standard_Redacted.md - 13.38s */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="font-medium">WA_Standard_Redacted.md</span>
                            <span className="text-muted-foreground">13.38s</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div className="bg-emerald-500 h-2 rounded-full transition-all duration-300" style={{ width: '61.5%' }}></div>
                          </div>
                        </div>
                        
                        {/* WA_2_Redacted.md - 6.92s */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="font-medium">WA_2_Redacted.md</span>
                            <span className="text-muted-foreground">6.92s</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div className="bg-amber-500 h-2 rounded-full transition-all duration-300" style={{ width: '31.8%' }}></div>
                          </div>
                        </div>
                        
                        {/* TN_Contract2_Redacted.md - 5.6s */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="font-medium">TN_Contract2_Redacted.md</span>
                            <span className="text-muted-foreground">5.6s</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div className="bg-red-500 h-2 rounded-full transition-all duration-300" style={{ width: '25.7%' }}></div>
                          </div>
                        </div>
                        
                        {/* WA_1_Redacted.md - 5.1s */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="font-medium">WA_1_Redacted.md</span>
                            <span className="text-muted-foreground">5.1s</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div className="bg-slate-500 h-2 rounded-full transition-all duration-300" style={{ width: '23.4%' }}></div>
                          </div>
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
    </div>
  )
}
