import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const query = searchParams.get('query')
  const attribute = searchParams.get('attribute') || 'all'

  if (!query) {
    return NextResponse.json({ error: 'Query parameter is required' }, { status: 400 })
  }

  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800))

  // Mock search results based on query
  const mockResults = [
    {
      chunk_id: "chunk_001",
      contract_id: "TN_contract_01",
      similarity: 0.94,
      preview_text: "Provider shall maintain adequate professional liability insurance coverage in amounts not less than one million dollars per occurrence and three million dollars in aggregate..."
    },
    {
      chunk_id: "chunk_045",
      contract_id: "WA_contract_03",
      similarity: 0.87,
      preview_text: "The healthcare provider must ensure compliance with all applicable federal, state, and local regulations governing the provision of healthcare services..."
    },
    {
      chunk_id: "chunk_123",
      contract_id: "TN_contract_05",
      similarity: 0.82,
      preview_text: "Medicare reimbursement rates shall be applied according to current CMS guidelines and fee schedules as updated from time to time..."
    },
    {
      chunk_id: "chunk_089",
      contract_id: "WA_contract_02",
      similarity: 0.78,
      preview_text: "Notwithstanding any other provision in this agreement, the sole discretion clause applies to all matters relating to quality assurance and peer review..."
    },
    {
      chunk_id: "chunk_156",
      contract_id: "TN_contract_04",
      similarity: 0.75,
      preview_text: "Quality assurance measures and performance improvement activities must be implemented within thirty (30) days of contract execution..."
    }
  ]

  // Filter by attribute if specified
  let filteredResults = mockResults
  if (attribute !== 'all') {
    // In a real implementation, you would filter based on the attribute
    filteredResults = mockResults.slice(0, 3) // Simulate fewer results for specific attributes
  }

  return NextResponse.json({
    query,
    attribute,
    results: filteredResults,
    total_results: filteredResults.length,
    search_time_ms: 847
  })
}
