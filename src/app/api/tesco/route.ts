import { NextRequest, NextResponse } from 'next/server'

// Define CORS headers to handle all potential browser-sent headers
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With, Cache-Control, Pragma, Expires',
  'Access-Control-Max-Age': '86400',
}

// Keep the proxy close to Tesco's UK preview origin; US serverless egress has seen upstream fetch failures.
export const runtime = 'edge'
export const preferredRegion = 'lhr1'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    console.log('🚀 Proxying GraphQL request to Tesco API:', {
      query: body.query?.substring(0, 100) + '...',
      variables: body.variables
    })
    
    // Try original working API endpoint first
    // The /shoppingexperience path doesn't exist on Tesco's API gateway
    const response = await fetch('https://origin-preview1-mango.omnichannel.tescocloud.com/api', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Region': 'UK',
      },
      body: JSON.stringify(body),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('❌ API error:', response.status, errorText)
      return NextResponse.json(
        { 
          error: `API request failed with status ${response.status}`,
          details: errorText 
        },
        { 
          status: response.status,
          headers: corsHeaders,
        }
      )
    }

    const data = await response.json()

    return NextResponse.json(data, {
      status: response.status,
      headers: corsHeaders,
    })
  } catch (error) {
    console.error('❌ Proxy error:', error)
    return NextResponse.json(
      { 
        error: 'Failed to fetch data',
        details: error instanceof Error ? error.message : String(error)
      },
      { 
        status: 500,
        headers: corsHeaders,
      }
    )
  }
}

export async function OPTIONS() {
  return NextResponse.json({}, {
    status: 200,
    headers: corsHeaders,
  })
}
