"use client"

import { useEffect, useState } from "react"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts"
import { Loader2, CheckCircle, XCircle } from "lucide-react"

interface StandardData {
  type: string
  count: number
  percentage: number
}

interface StandardVsNonStandardData {
  data: StandardData[]
  total_providers: number
  standard_count: number
  non_standard_count: number
  standard_percentage: number
  non_standard_percentage: number
  success: boolean
}

const COLORS = {
  standard: "hsl(var(--chart-1))",
  "non-standard": "hsl(var(--chart-2))"
}

export function StandardVsNonStandardChart() {
  const [data, setData] = useState<StandardVsNonStandardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const response = await fetch('/api/analytics/standard-vs-nonstandard')
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        
        const result: StandardVsNonStandardData = await response.json()
        setData(result)
      } catch (err) {
        console.error('Error fetching standard vs non-standard data:', err)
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
          <span className="text-muted-foreground">Loading standard vs non-standard data...</span>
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
        <p className="text-muted-foreground">No standard vs non-standard data available</p>
      </div>
    )
  }

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="font-medium mb-2 capitalize">{data.type}</p>
          <div className="space-y-1 text-sm">
            <p>Count: <span className="font-medium text-primary">{data.count.toLocaleString()}</span></p>
            <p>Percentage: <span className="font-medium">{data.percentage.toFixed(1)}%</span></p>
          </div>
        </div>
      )
    }
    return null
  }

  const CustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
    const RADIAN = Math.PI / 180
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5
    const x = cx + radius * Math.cos(-midAngle * RADIAN)
    const y = cy + radius * Math.sin(-midAngle * RADIAN)

    return (
      <text 
        x={x} 
        y={y} 
        fill="white" 
        textAnchor={x > cx ? 'start' : 'end'} 
        dominantBaseline="central"
        className="text-sm font-medium"
      >
        {`${(percent * 100).toFixed(1)}%`}
      </text>
    )
  }

  return (
    <div className="space-y-6">
      {/* Chart */}
      <ResponsiveContainer width="100%" height={400}>
        <PieChart>
          <Pie
            data={data.data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={CustomLabel}
            outerRadius={120}
            fill="#8884d8"
            dataKey="count"
          >
            {data.data.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={entry.type === 'standard' ? COLORS.standard : COLORS["non-standard"]} 
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            verticalAlign="bottom" 
            height={36}
            formatter={(value, entry) => (
              <span className="capitalize text-sm">{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-muted/50 rounded-lg text-center">
          <div className="flex items-center justify-center mb-2">
            <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
            <span className="text-sm font-medium text-muted-foreground">Standard</span>
          </div>
          <div className="text-2xl font-bold text-green-600">
            {data.standard_count.toLocaleString()}
          </div>
          <div className="text-sm text-muted-foreground">
            {data.standard_percentage.toFixed(1)}% of total
          </div>
        </div>

        <div className="p-4 bg-muted/50 rounded-lg text-center">
          <div className="flex items-center justify-center mb-2">
            <XCircle className="w-5 h-5 text-red-600 mr-2" />
            <span className="text-sm font-medium text-muted-foreground">Non-Standard</span>
          </div>
          <div className="text-2xl font-bold text-red-600">
            {data.non_standard_count.toLocaleString()}
          </div>
          <div className="text-sm text-muted-foreground">
            {data.non_standard_percentage.toFixed(1)}% of total
          </div>
        </div>

        <div className="p-4 bg-muted/50 rounded-lg text-center">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-primary" />
            <span className="text-sm font-medium text-muted-foreground">Total Clauses</span>
          </div>
          <div className="text-2xl font-bold text-primary">
            {data.total_clauses.toLocaleString()}
          </div>
          <div className="text-sm text-muted-foreground">
            All clauses analyzed
          </div>
        </div>
      </div>

      {/* Quality Insights */}
      <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Data Quality Insights</h4>
        <div className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
          <p>• Standard clauses follow established contract templates</p>
          <p>• Non-standard clauses may require compliance review</p>
          <p>• Higher standard percentage indicates better template adherence</p>
        </div>
      </div>
    </div>
  )
}