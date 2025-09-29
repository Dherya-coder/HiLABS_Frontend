import { NextResponse } from 'next/server'

// Mock data for chunk size histogram
// In a real application, this would query your metrics data
const mockData = {
  chart_type: "histogram",
  title: "Distribution of Chunk Token Lengths",
  data: [
    { bin_start: 0, bin_end: 100, count: 45, percentage: 5.2 },
    { bin_start: 100, bin_end: 200, count: 123, percentage: 14.1 },
    { bin_start: 200, bin_end: 300, count: 187, percentage: 21.4 },
    { bin_start: 300, bin_end: 400, count: 156, percentage: 17.9 },
    { bin_start: 400, bin_end: 500, count: 134, percentage: 15.3 },
    { bin_start: 500, bin_end: 600, count: 98, percentage: 11.2 },
    { bin_start: 600, bin_end: 700, count: 67, percentage: 7.7 },
    { bin_start: 700, bin_end: 800, count: 34, percentage: 3.9 },
    { bin_start: 800, bin_end: 900, count: 18, percentage: 2.1 },
    { bin_start: 900, bin_end: 1000, count: 11, percentage: 1.3 }
  ],
  stats: {
    mean: 387.5,
    median: 365.0,
    min: 45,
    max: 987,
    std: 156.8
  },
  x_axis: "Token Count",
  y_axis: "Frequency",
  success: true
}

export async function GET() {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 600))
    
    return NextResponse.json(mockData)
  } catch (error) {
    console.error('Error fetching chunk size histogram data:', error)
    return NextResponse.json(
      { error: 'Failed to fetch chunk size histogram data', success: false },
      { status: 500 }
    )
  }
}

export async function POST() {
  // Handle POST requests if needed for filtering/parameters
  return GET()
}
