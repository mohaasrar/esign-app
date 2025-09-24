'use client'

import { useState } from 'react'
import axios from 'axios'

export default function TestSignaturePage() {
  const [result, setResult] = useState<string>('')
  const [loading, setLoading] = useState(false)

  const testSignature = async () => {
    setLoading(true)
    setResult('Testing...')
    
    try {
      const testSignatureData = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg=='
      
      const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/signature`, {
        contractId: 'test',
        companyName: 'Test Company',
        price: 1000,
        validityDate: '2024-12-31',
        amount: 1500,
        noncomplianceFee: 100,
        signature: testSignatureData
      })

      setResult(`Success! PDF URL: ${response.data.signedPdfUrl}`)
    } catch (error: any) {
      console.error('Error:', error)
      setResult(`Error: ${error.message}`)
      if (error.response) {
        setResult(`Error: ${error.response.status} - ${JSON.stringify(error.response.data)}`)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-8">
        <h1 className="text-2xl font-bold text-center text-gray-900 mb-6">
          Signature Test Page
        </h1>
        
        <button
          onClick={testSignature}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors duration-200 mb-4"
        >
          {loading ? 'Testing...' : 'Test Signature Submission'}
        </button>
        
        {result && (
          <div className="mt-4 p-4 bg-gray-100 rounded-lg">
            <pre className="text-sm text-gray-700 whitespace-pre-wrap">{result}</pre>
          </div>
        )}
        
        <div className="mt-6 text-center">
          <a href="/" className="text-blue-600 hover:text-blue-800">
            ← Back to Home
          </a>
        </div>
      </div>
    </div>
  )
}
