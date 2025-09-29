# Trash Folder - Unused Files Archive

This folder contains files and components that were part of the original provider/specialty analytics system but are no longer used in the current contract-focused analytics dashboard.

## Moved on: 2025-09-29

### Pages Moved to Trash (`/trash/app/`)
- ~~`ai-chat/` - AI Assistant chat interface~~ **RESTORED 2025-09-29**
- `classification/` - Classification metrics page  
- `duplicates/` - Duplicate analysis page
- `embedding/` - Embedding metrics page
- `parsing/` - Parsing metrics page
- `providers/` - Provider directory page
- `redaction/` - Redaction metrics page

### Components Moved to Trash (`/trash/components/`)
- ~~`ai-assistant-sidebar.tsx` - AI chat sidebar component~~ **RESTORED 2025-09-29**
- ~~`chat-initiator.tsx` - Chat initiation component~~ **RESTORED 2025-09-29**
- `data-quality-chart.tsx` - Data quality visualization
- `duplicate-detection-panel.tsx` - Duplicate detection UI
- `duplicate-network-chart.tsx` - Network chart for duplicates
- `issues-by-specialty-chart.tsx` - Specialty issues chart
- `license-expiration-panel.tsx` - License expiration UI
- ~~`natural-language-query.tsx` - NL query component~~ **RESTORED 2025-09-29**
- `provider-table.tsx` - Provider data table
- `providers-by-state-chart.tsx` - State-based provider chart
- `specialty-experience-chart.tsx` - Specialty experience visualization

### API Routes Moved to Trash (`/trash/api/`)
- `duplicates/` - Duplicate detection API
- `process_csv/` - CSV processing API
- `providers/` - Provider data API
- `providers-by-specialty/` - Specialty-based provider API
- `providers-by-state/` - State-based provider API
- ~~`query/` - General query API~~ **RESTORED 2025-09-29**
- `specialty-experience/` - Specialty experience API
- ~~`standard-vs-nonstandard/` - Standard comparison API (old version)~~ **RESTORED 2025-09-29**

## Currently Active Files

### Active Pages (`/app/analytics/`)
- `page.tsx` - Main Analytics Dashboard
- `compliance/page.tsx` - Compliance Analysis
- `explorer/page.tsx` - Clause & Similarity Explorer
- `ai-chat/page.tsx` - AI Assistant **RESTORED**

### Active Components (`/components/analytics/`)
- `contract-standard-chart.tsx` - Contract standard comparison
- `hilabs-1- stdvsnonstd.tsx` - Standard vs non-standard chart
- `hilabs-2-chunksize histogram.tsx` - Chunk size histogram
- `hilabs-3-heatmap.tsx` - Attribute state heatmap
- `ai-assistant-sidebar.tsx` - AI chat sidebar **RESTORED**
- `chat-initiator.tsx` - Chat initiation component **RESTORED**
- `natural-language-query.tsx` - NL query component **RESTORED**

### Active API Routes (`/app/api/`)
- `analytics/attribute-state-heatmap/` - Heatmap data
- `analytics/chunk-size-histogram/` - Histogram data  
- `analytics/contract-standard-comparison/` - Contract comparison data
- `analytics/standard-vs-nonstandard/` - Standard vs non-standard API (old version) **RESTORED**
- `metrics/parsing-embedding-summary/` - Parsing & embedding metrics
- `search/similarity/` - Similarity search API
- `query/` - General query API **RESTORED**

## Reason for Moving

The frontend has shifted from provider/specialty analytics to contract (PDF) data visualization. These files were moved to maintain a clean, focused codebase while preserving the original work for potential future reference.

## Recovery

If any of these files are needed in the future, they can be moved back from this trash folder to their original locations.
