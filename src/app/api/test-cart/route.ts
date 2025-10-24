import { NextResponse } from 'next/server'
import { getmaytoken } from '@/utility/token'

export async function POST() {
  try {
    const token = await getmaytoken()
    
    if (!token) {
      return NextResponse.json({ 
        success: false, 
        error: "No authentication token found. Please log in." 
      }, { status: 401 })
    }

    return NextResponse.json({ 
      success: true, 
      message: "Authentication token found!",
      token: token 
    })
  } catch (error) {
    console.error("Authentication test failed:", error)
    return NextResponse.json({ 
      success: false, 
      error: "Authentication test failed" 
    }, { status: 500 })
  }
}
