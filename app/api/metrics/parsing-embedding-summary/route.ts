import { NextResponse } from 'next/server'

export async function GET() {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500))

  const metrics = {
    avg_parsing_time_sec: 17.1,
    avg_ocr_pages_per_pdf: 6.5,
    avg_chunks_per_pdf: 48.2,
    avg_tokens_per_chunk: 142.3,
    total_chunks: 967,
    total_pdfs: 12,
    total_embeddings: 3936,
    embedding_coverage_pct: Math.round((3936 / 967) * 100 * 10) / 10, // 99.3%
    avg_embedding_latency_ms: 520.4,
    embedding_outlier_count: 7,
    redaction_count: 16,
    redaction_density: Math.round((16 / 967) * 1000) / 1000, // 0.059
    timestamp: new Date().toISOString()
  }

  return NextResponse.json(metrics)
}
