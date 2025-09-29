"use client"

import { useEffect, useState } from "react"
import { Loader2, Grid3X3 } from "lucide-react"

interface HeatmapValue {
  state: string
  value: number
  count: number
}

interface HeatmapRow {
  attribute: string
  values: HeatmapValue[]
}

interface HeatmapData {
  chart_type: string
  title: string
  data: HeatmapRow[]
  states: string[]
  attributes: string[]
  x_axis: string
  y_axis: string
  success?: boolean
}

export function AttributeStateHeatmapChart() {
  const [data, setData] = useState<HeatmapData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const response = await fetch('/api/analytics/attribute-state-heatmap')
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        
        const result: HeatmapData = await response.json()
        setData(result)
      } catch (err) {
        console.error('Error fetching heatmap data:', err)
        setError(err instanceof Error ? err.message : 'Failed to fetch data')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[500px]">
        <div className="flex items-center space-x-2">
          <Loader2 className="w-6 h-6 animate-spin" />
          <span className="text-muted-foreground">Loading attribute coverage heatmap...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-[500px]">
        <div className="text-center">
          <p className="text-destructive mb-2">Error loading data</p>
          <p className="text-sm text-muted-foreground">{error}</p>
        </div>
      </div>
    )
  }

  if (!data || !data.data || data.data.length === 0) {
    return (
      <div className="flex items-center justify-center h-[500px]">
        <p className="text-muted-foreground">No heatmap data available</p>
      </div>
    )
  }

  // Get color intensity based on value (0-1 range)
  const getColorIntensity = (value: number) => {
    const intensity = Math.min(Math.max(value, 0), 1)
    return `rgba(59, 130, 246, ${intensity})` // Blue with varying opacity
  }

  // Get text color based on background intensity
  const getTextColor = (value: number) => {
    return value > 0.5 ? 'white' : 'black'
  }

  const cellSize = 60
  const labelWidth = 120
  const headerHeight = 80

  return (
    <div className="space-y-6">
      {/* Chart Header */}
      <div className="flex items-center space-x-2">
        <Grid3X3 className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-semibold">{data.title}</h3>
      </div>

      {/* Heatmap */}
      <div className="overflow-auto border rounded-lg bg-card">
        <div 
          className="relative"
          style={{ 
            width: labelWidth + (data.states.length * cellSize),
            height: headerHeight + (data.attributes.length * cellSize)
          }}
        >
          {/* Column headers (States) */}
          <div className="absolute" style={{ left: labelWidth, top: 0 }}>
            {data.states.map((state, colIndex) => (
              <div
                key={state}
                className="absolute flex items-center justify-center text-xs font-medium text-muted-foreground"
                style={{
                  left: colIndex * cellSize,
                  top: 0,
                  width: cellSize,
                  height: headerHeight,
                  transform: 'rotate(-45deg)',
                  transformOrigin: 'center center'
                }}
              >
                {state}
              </div>
            ))}
          </div>

          {/* Row headers (Attributes) and cells */}
          {data.data.map((row, rowIndex) => (
            <div key={row.attribute} className="absolute" style={{ top: headerHeight + (rowIndex * cellSize) }}>
              {/* Row header */}
              <div
                className="absolute flex items-center text-xs font-medium text-muted-foreground px-2"
                style={{
                  left: 0,
                  top: 0,
                  width: labelWidth,
                  height: cellSize,
                  borderRight: '1px solid hsl(var(--border))'
                }}
              >
                <span className="truncate" title={row.attribute}>
                  {row.attribute}
                </span>
              </div>

              {/* Data cells */}
              {row.values.map((cell, colIndex) => (
                <div
                  key={`${row.attribute}-${cell.state}`}
                  className="absolute border border-border flex items-center justify-center text-xs font-medium cursor-pointer hover:ring-2 hover:ring-primary/50 transition-all"
                  style={{
                    left: labelWidth + (colIndex * cellSize),
                    top: 0,
                    width: cellSize,
                    height: cellSize,
                    backgroundColor: getColorIntensity(cell.value),
                    color: getTextColor(cell.value)
                  }}
                  title={`${row.attribute} in ${cell.state}: ${cell.value.toFixed(3)} (${cell.count} records)`}
                >
                  <div className="text-center">
                    <div className="font-semibold">{cell.value.toFixed(2)}</div>
                    <div className="text-[10px] opacity-80">({cell.count})</div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center space-x-4 p-4 bg-muted/50 rounded-lg">
        <span className="text-sm font-medium">Coverage Intensity:</span>
        <div className="flex items-center space-x-2">
          <div className="flex">
            {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((intensity) => (
              <div
                key={intensity}
                className="w-6 h-6 border border-border flex items-center justify-center text-xs"
                style={{
                  backgroundColor: getColorIntensity(intensity),
                  color: getTextColor(intensity)
                }}
              >
                {intensity.toFixed(1)}
              </div>
            ))}
          </div>
          <span className="text-xs text-muted-foreground ml-2">
            (Low → High Coverage)
          </span>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-muted/50 rounded-lg">
        <div className="text-center">
          <div className="text-lg font-semibold text-primary">
            {data.attributes.length}
          </div>
          <div className="text-xs text-muted-foreground">Total Attributes</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-blue-600">
            {data.states.length}
          </div>
          <div className="text-xs text-muted-foreground">States/Regions</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-green-600">
            {(data.data.reduce((sum, row) => 
              sum + row.values.reduce((rowSum, cell) => rowSum + cell.value, 0), 0
            ) / (data.attributes.length * data.states.length)).toFixed(3)}
          </div>
          <div className="text-xs text-muted-foreground">Avg Coverage</div>
        </div>
      </div>

      {/* Analysis Insights */}
      <div className="p-4 bg-purple-50 dark:bg-purple-950/20 rounded-lg border border-purple-200 dark:border-purple-800">
        <h4 className="font-semibold text-purple-900 dark:text-purple-100 mb-2">Coverage Analysis</h4>
        <div className="text-sm text-purple-800 dark:text-purple-200 space-y-1">
          <p>• Darker cells indicate higher attribute coverage in that state</p>
          <p>• Numbers show similarity scores (0-1) and record counts</p>
          <p>• Hover over cells for detailed information</p>
          <p>• Identify gaps where certain attributes have low coverage</p>
        </div>
      </div>
    </div>
  )
}