import { NextResponse } from 'next/server'

// Mock data for contract standard vs non-standard comparison
// In a real application, this would query your contract metrics data
const mockData = {
  chart_type: "grouped_bar",
  title: "Standard vs Non-Standard Clauses by Contract",
  data: [
    {
      contract_id: "contract_001_healthcare_ca",
      contract_name: "Healthcare CA",
      state: "CA",
      standard: 145,
      non_standard: 23,
      total: 168,
      standard_percentage: 86.3
    },
    {
      contract_id: "contract_002_insurance_tx",
      contract_name: "Insurance TX",
      state: "TX",
      standard: 132,
      non_standard: 31,
      total: 163,
      standard_percentage: 81.0
    },
    {
      contract_id: "contract_003_medical_ny",
      contract_name: "Medical NY",
      state: "NY",
      standard: 98,
      non_standard: 45,
      total: 143,
      standard_percentage: 68.5
    },
    {
      contract_id: "contract_004_provider_fl",
      contract_name: "Provider FL",
      state: "FL",
      standard: 87,
      non_standard: 38,
      total: 125,
      standard_percentage: 69.6
    },
    {
      contract_id: "contract_005_clinic_il",
      contract_name: "Clinic IL",
      state: "IL",
      standard: 76,
      non_standard: 29,
      total: 105,
      standard_percentage: 72.4
    },
    {
      contract_id: "contract_006_hospital_wa",
      contract_name: "Hospital WA",
      state: "WA",
      standard: 112,
      non_standard: 18,
      total: 130,
      standard_percentage: 86.2
    },
    {
      contract_id: "contract_007_dental_az",
      contract_name: "Dental AZ",
      state: "AZ",
      standard: 65,
      non_standard: 42,
      total: 107,
      standard_percentage: 60.7
    },
    {
      contract_id: "contract_008_pharmacy_or",
      contract_name: "Pharmacy OR",
      state: "OR",
      standard: 89,
      non_standard: 21,
      total: 110,
      standard_percentage: 80.9
    },
    {
      contract_id: "contract_009_urgent_nv",
      contract_name: "Urgent NV",
      state: "NV",
      standard: 54,
      non_standard: 36,
      total: 90,
      standard_percentage: 60.0
    },
    {
      contract_id: "contract_010_specialty_co",
      contract_name: "Specialty CO",
      state: "CO",
      standard: 78,
      non_standard: 15,
      total: 93,
      standard_percentage: 83.9
    },
    {
      contract_id: "contract_011_rehab_ut",
      contract_name: "Rehab UT",
      state: "UT",
      standard: 43,
      non_standard: 27,
      total: 70,
      standard_percentage: 61.4
    },
    {
      contract_id: "contract_012_mental_nm",
      contract_name: "Mental Health NM",
      state: "NM",
      standard: 67,
      non_standard: 19,
      total: 86,
      standard_percentage: 77.9
    },
    {
      contract_id: "contract_013_pediatric_id",
      contract_name: "Pediatric ID",
      state: "ID",
      standard: 52,
      non_standard: 33,
      total: 85,
      standard_percentage: 61.2
    },
    {
      contract_id: "contract_014_geriatric_mt",
      contract_name: "Geriatric MT",
      state: "MT",
      standard: 38,
      non_standard: 22,
      total: 60,
      standard_percentage: 63.3
    },
    {
      contract_id: "contract_015_emergency_wy",
      contract_name: "Emergency WY",
      state: "WY",
      standard: 29,
      non_standard: 16,
      total: 45,
      standard_percentage: 64.4
    }
  ],
  x_axis: "Contract",
  y_axis: "Count",
  success: true
}

export async function GET() {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 550))
    
    return NextResponse.json(mockData)
  } catch (error) {
    console.error('Error fetching contract standard comparison data:', error)
    return NextResponse.json(
      { error: 'Failed to fetch contract standard comparison data', success: false },
      { status: 500 }
    )
  }
}

export async function POST() {
  // Handle POST requests if needed for filtering/parameters
  return GET()
}
