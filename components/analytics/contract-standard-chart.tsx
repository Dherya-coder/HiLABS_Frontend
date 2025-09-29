"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"
import { BarChart2 } from "lucide-react"

interface ContractData {
  contract_id: string
  contract_name: string
  state: string
  standard: number
  non_standard: number
  total: number
  standard_percentage: number
}

export function ContractStandardChart() {
  // Contract data from user input
  const rawData = {
    "TN1_redacted": {"std": 10, "non_std": 17},
    "TN2_redacted": {"std": 8, "non_std": 19},
    "TN3_redacted": {"std": 14, "non_std": 13},
    "TN4_redacted": {"std": 15, "non_std": 12},
    "TN5_redacted": {"std": 12, "non_std": 15},
    "WA1_redacted": {"std": 10, "non_std": 17},
    "WA2_redacted": {"std": 9, "non_std": 18},
    "WA3_redacted": {"std": 13, "non_std": 14},
    "WA4_redacted": {"std": 10, "non_std": 17},
    "WA5_redacted": {"std": 0, "non_std": 27}
  }

  // Transform data into chart format
  const contractData: ContractData[] = Object.entries(rawData).map(([contractId, values]) => {
    const total = values.std + values.non_std
    const standardPercentage = total > 0 ? (values.std / total) * 100 : 0
    const state = contractId.startsWith('TN') ? 'TN' : 'WA'
    
    return {
      contract_id: contractId,
      contract_name: contractId,
      state: state,
      standard: values.std,
      non_standard: values.non_std,
      total: total,
      standard_percentage: Math.round(standardPercentage * 10) / 10
    }
  })

  const data = {
    chart_type: "stacked_bar",
    title: "Standard vs Non-Standard Clauses by Contract",
    data: contractData,
    x_axis: "Contract",
    y_axis: "Number of Clauses"
  }

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const contractData = payload[0].payload
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="font-medium mb-2">{contractData.contract_name}</p>
          <div className="space-y-1 text-sm">
            <p>State: <span className="font-medium">{contractData.state}</span></p>
            <p>Standard: <span className="font-medium text-green-600">{contractData.standard}</span></p>
            <p>Non-Standard: <span className="font-medium text-red-600">{contractData.non_standard}</span></p>
            <p>Total: <span className="font-medium">{contractData.total}</span></p>
            <p>Standard Rate: <span className="font-medium">{contractData.standard_percentage}%</span></p>
          </div>
        </div>
      )
    }
    return null
  }

  // Sort by standard percentage for better visualization
  const sortedData = [...data.data].sort((a, b) => b.standard_percentage - a.standard_percentage)

  // Take top 15 contracts for better readability
  const chartData = sortedData.slice(0, 15)

  return (
    <div className="space-y-6">
      {/* Chart Header */}
      <div className="flex items-center space-x-2">
        <BarChart2 className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-semibold">{data.title}</h3>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={500}>
        <BarChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 100 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
          <XAxis 
            dataKey="contract_name"
            tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
            axisLine={{ stroke: "hsl(var(--border))" }}
            angle={-45}
            textAnchor="end"
            height={120}
            interval={0}
          />
          <YAxis 
            tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
            axisLine={{ stroke: "hsl(var(--border))" }}
            label={{ value: data.y_axis, angle: -90, position: 'insideLeft' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            verticalAlign="top" 
            height={36}
            iconType="rect"
          />
          <Bar 
            dataKey="standard" 
            fill="hsl(142, 76%, 36%)" 
            name="Standard Clauses"
            radius={[0, 0, 0, 0]}
            opacity={0.8}
          />
          <Bar 
            dataKey="non_standard" 
            fill="hsl(0, 84%, 60%)" 
            name="Non-Standard Clauses"
            radius={[0, 0, 0, 0]}
            opacity={0.8}
          />
        </BarChart>
      </ResponsiveContainer>

      {/* Summary Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-muted/50 rounded-lg">
        <div className="text-center">
          <div className="text-lg font-semibold text-primary">
            {data.data.length}
          </div>
          <div className="text-xs text-muted-foreground">Total Contracts</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-green-600">
            {data.data.reduce((sum, contract) => sum + contract.standard, 0).toLocaleString()}
          </div>
          <div className="text-xs text-muted-foreground">Total Standard</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-red-600">
            {data.data.reduce((sum, contract) => sum + contract.non_standard, 0).toLocaleString()}
          </div>
          <div className="text-xs text-muted-foreground">Total Non-Standard</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-blue-600">
            {(data.data.reduce((sum, contract) => sum + contract.standard_percentage, 0) / data.data.length).toFixed(1)}%
          </div>
          <div className="text-xs text-muted-foreground">Avg Standard Rate</div>
        </div>
      </div>

    </div>
  )
}
