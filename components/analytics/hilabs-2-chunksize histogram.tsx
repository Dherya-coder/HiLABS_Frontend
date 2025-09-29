"use client"

import { useEffect, useState } from "react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Loader2, BarChart3 } from "lucide-react"

interface HistogramBin {
  bin_start: number
  bin_end: number
  count: number
  percentage: number
}

interface ChunkSizeHistogramData {
  chart_type: string
  title: string
  data: HistogramBin[]
  stats: {
    mean: number
    median: number
    min: number
    max: number
    std: number
  }
  x_axis: string
  y_axis: string
  success?: boolean
}

export function ChunkSizeHistogramChart() {
  const [data, setData] = useState<ChunkSizeHistogramData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const response = await fetch('/api/analytics/chunk-size-histogram')
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        
        const result: ChunkSizeHistogramData = await response.json()
        setData(result)
      } catch (err) {
        console.error('Error fetching chunk size histogram data:', err)
        setError(err instanceof Error ? err.message : 'Failed to fetch data')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[400px]">
        <div className="flex items-center space-x-2">
          <Loader2 className="w-6 h-6 animate-spin" />
          <span className="text-muted-foreground">Loading chunk size distribution...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-[400px]">
        <div className="text-center">
          <p className="text-destructive mb-2">Error loading data</p>
          <p className="text-sm text-muted-foreground">{error}</p>
        </div>
      </div>
    )
  }

  if (!data || !data.data || data.data.length === 0) {
    return (
      <div className="flex items-center justify-center h-[400px]">
        <p className="text-muted-foreground">No chunk size data available</p>
      </div>
    )
  }

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const binData = payload[0].payload
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="font-medium mb-2">
            {binData.bin_start} - {binData.bin_end} tokens
          </p>
          <div className="space-y-1 text-sm">
            <p>Count: <span className="font-medium text-primary">{binData.count}</span></p>
            <p>Percentage: <span className="font-medium">{binData.percentage.toFixed(1)}%</span></p>
          </div>
        </div>
      )
    }
    return null
  }

  // Format bin labels for x-axis
  const chartData = data.data.map(bin => ({
    ...bin,
    label: `${bin.bin_start}-${bin.bin_end}`
  }))

  return (
    <div className="space-y-6">
      {/* Chart Header */}
      <div className="flex items-center space-x-2">
        <BarChart3 className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-semibold">{data.title}</h3>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
          <XAxis 
            dataKey="label"
            tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
            axisLine={{ stroke: "hsl(var(--border))" }}
            angle={-45}
            textAnchor="end"
            height={80}
          />
          <YAxis 
            tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
            axisLine={{ stroke: "hsl(var(--border))" }}
            label={{ value: data.y_axis, angle: -90, position: 'insideLeft' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar 
            dataKey="count" 
            fill="hsl(var(--primary))" 
            radius={[4, 4, 0, 0]}
            opacity={0.8}
          />
        </BarChart>
      </ResponsiveContainer>

      {/* Statistics Summary */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 p-4 bg-muted/50 rounded-lg">
        <div className="text-center">
          <div className="text-lg font-semibold text-blue-600">
            {data.stats.mean}
          </div>
          <div className="text-xs text-muted-foreground">Mean</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-green-600">
            {data.stats.median}
          </div>
          <div className="text-xs text-muted-foreground">Median</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-orange-600">
            {data.stats.min} - {data.stats.max}
          </div>
          <div className="text-xs text-muted-foreground">Range</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-purple-600">
            {data.stats.std}
          </div>
          <div className="text-xs text-muted-foreground">Std Dev</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-primary">
            {data.data.reduce((sum, bin) => sum + bin.count, 0)}
          </div>
          <div className="text-xs text-muted-foreground">Total Chunks</div>
        </div>
      </div>

      {/* Analysis Insights */}
      <div className="p-4 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
        <h4 className="font-semibold text-green-900 dark:text-green-100 mb-2">Distribution Analysis</h4>
        <div className="text-sm text-green-800 dark:text-green-200 space-y-1">
          <p>• Mean chunk size: {data.stats.mean} tokens (optimal range: 200-800)</p>
          <p>• Standard deviation: {data.stats.std} indicates {data.stats.std < 100 ? 'consistent' : 'variable'} chunk sizes</p>
          <p>• {data.stats.median < data.stats.mean ? 'Right-skewed' : 'Left-skewed'} distribution pattern</p>
        </div>
      </div>
    </div>
  )
}