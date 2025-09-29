import { NextResponse } from 'next/server'

// Mock data for attribute vs state heatmap
// In a real application, this would query your metrics data
const mockData = {
  chart_type: "heatmap",
  title: "Attribute Coverage by State",
  data: [
    {
      attribute: "Provider Name",
      values: [
        { state: "CA", value: 0.95, count: 1234 },
        { state: "TX", value: 0.87, count: 987 },
        { state: "NY", value: 0.92, count: 876 },
        { state: "FL", value: 0.89, count: 654 },
        { state: "IL", value: 0.91, count: 543 }
      ]
    },
    {
      attribute: "License Number",
      values: [
        { state: "CA", value: 0.78, count: 1156 },
        { state: "TX", value: 0.82, count: 923 },
        { state: "NY", value: 0.85, count: 812 },
        { state: "FL", value: 0.73, count: 598 },
        { state: "IL", value: 0.79, count: 487 }
      ]
    },
    {
      attribute: "Specialty",
      values: [
        { state: "CA", value: 0.88, count: 1198 },
        { state: "TX", value: 0.91, count: 945 },
        { state: "NY", value: 0.86, count: 834 },
        { state: "FL", value: 0.83, count: 621 },
        { state: "IL", value: 0.87, count: 512 }
      ]
    },
    {
      attribute: "Address",
      values: [
        { state: "CA", value: 0.72, count: 1089 },
        { state: "TX", value: 0.68, count: 876 },
        { state: "NY", value: 0.75, count: 765 },
        { state: "FL", value: 0.71, count: 567 },
        { state: "IL", value: 0.69, count: 456 }
      ]
    },
    {
      attribute: "Phone Number",
      values: [
        { state: "CA", value: 0.65, count: 987 },
        { state: "TX", value: 0.71, count: 823 },
        { state: "NY", value: 0.68, count: 712 },
        { state: "FL", value: 0.63, count: 534 },
        { state: "IL", value: 0.66, count: 423 }
      ]
    },
    {
      attribute: "Email",
      values: [
        { state: "CA", value: 0.45, count: 678 },
        { state: "TX", value: 0.52, count: 567 },
        { state: "NY", value: 0.48, count: 489 },
        { state: "FL", value: 0.41, count: 345 },
        { state: "IL", value: 0.44, count: 287 }
      ]
    }
  ],
  states: ["CA", "TX", "NY", "FL", "IL"],
  attributes: ["Provider Name", "License Number", "Specialty", "Address", "Phone Number", "Email"],
  x_axis: "State",
  y_axis: "Attribute",
  success: true
}

export async function GET() {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 700))
    
    return NextResponse.json(mockData)
  } catch (error) {
    console.error('Error fetching attribute state heatmap data:', error)
    return NextResponse.json(
      { error: 'Failed to fetch attribute state heatmap data', success: false },
      { status: 500 }
    )
  }
}

export async function POST() {
  // Handle POST requests if needed for filtering/parameters
  return GET()
}
