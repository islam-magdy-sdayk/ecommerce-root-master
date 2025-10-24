"use client"

import { useSession } from 'next-auth/react'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'

export default function TestAuth() {
  const { data: session, status } = useSession()

  const testAddToCart = async () => {
    try {
      const response = await fetch('/api/test-cart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ productId: 'test-id' })
      })
      
      const result = await response.json()
      
      if (result.success) {
        toast.success("Test successful!")
      } else {
        toast.error(result.error || "Test failed")
      }
    } catch (error) {
      toast.error("Test failed: " + (error as Error).message)
    }
  }

  if (status === "loading") return <div>Loading...</div>

  return (
    <div className="p-8 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Authentication Test</h1>
      
      <div className="mb-4">
        <p><strong>Status:</strong> {status}</p>
        <p><strong>Authenticated:</strong> {session ? "Yes" : "No"}</p>
        {session && (
          <div>
            <p><strong>User:</strong> {JSON.stringify(session.user, null, 2)}</p>
          </div>
        )}
      </div>

      <div className="space-y-2">
        <Button 
          onClick={() => window.location.href = '/login'}
          className="w-full"
        >
          Go to Login
        </Button>
        
        <Button 
          onClick={() => window.location.href = '/ragastr'}
          className="w-full"
        >
          Go to Register
        </Button>
        
        <Button 
          onClick={testAddToCart}
          className="w-full"
          disabled={!session}
        >
          Test Add to Cart
        </Button>
      </div>
    </div>
  )
}
