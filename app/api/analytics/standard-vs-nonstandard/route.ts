import { NextResponse } from 'next/server'

// Mock data for standard vs non-standard clause analysis
// In a real application, this would query your contract database
const mockData = {
  data: [
    {
      type: "standard",
      count: 101,
      percentage: 37.4
    },
    {
      type: "non-standard", 
      count: 169,
      percentage: 62.6
    }
  ],
  total_clauses: 270,
  standard_count: 101,
  non_standard_count: 169,
  standard_percentage: 37.4,
  non_standard_percentage: 62.6,
  success: true
}

export async function GET() {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500))
    
    return NextResponse.json(mockData)
  } catch (error) {
    console.error('Error fetching standard vs non-standard clause data:', error)
    return NextResponse.json(
      { error: 'Failed to fetch standard vs non-standard clause data', success: false },
      { status: 500 }
    )
  }
}

export async function POST() {
  // Handle POST requests if needed for filtering/parameters
  return GET()
}
