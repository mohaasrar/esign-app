'use client'

import { useState, useRef } from 'react'
import { useParams } from 'next/navigation'
import SignaturePad from 'react-signature-canvas'
import axios from 'axios'

interface ContractData {
  companyName: string
  price: number
  validityDate: string
  amount: number
  noncomplianceFee: number
}

export default function ContractPage() {
  const params = useParams()
  const contractId = params.id as string
  const signaturePadRef = useRef<SignaturePad>(null)
  
  const [contractData] = useState<ContractData>({
    companyName: `Company ${contractId}`,
    price: 10000,
    validityDate: '2024-12-31',
    amount: 15000,
    noncomplianceFee: 500
  })
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionResult, setSubmissionResult] = useState<{
    success: boolean
    signedPdfUrl?: string
    error?: string
  } | null>(null)

  const handleClearSignature = () => {
    if (signaturePadRef.current) {
      signaturePadRef.current.clear()
    }
  }

  const handleSubmitSignature = async () => {
    if (!signaturePadRef.current) {
      alert('Please sign the contract first')
      return
    }

    const isEmpty = signaturePadRef.current.isEmpty()
    if (isEmpty) {
      alert('Please provide your signature')
      return
    }

    setIsSubmitting(true)
    
    try {
      const signatureDataUrl = signaturePadRef.current.toDataURL('image/png')
      console.log('Signature data URL length:', signatureDataUrl.length)
      console.log('API URL:', process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001')
      
      const requestData = {
        contractId,
        ...contractData,
        signature: signatureDataUrl
      }
      console.log('Request data:', requestData)
      
      const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/signature`, requestData)

      setSubmissionResult({
        success: true,
        signedPdfUrl: response.data.signedPdfUrl
      })
    } catch (error: any) {
      console.error('Error submitting signature:', error)
      console.error('Error response:', error.response?.data)
      console.error('Error status:', error.response?.status)
      console.error('Error message:', error.message)
      
      let errorMessage = 'Failed to process signature. Please try again.'
      if (error.response?.data?.message) {
        errorMessage = `Error: ${Array.isArray(error.response.data.message) ? error.response.data.message.join(', ') : error.response.data.message}`
      } else if (error.message) {
        errorMessage = `Error: ${error.message}`
      }
      
      setSubmissionResult({
        success: false,
        error: errorMessage
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDownloadPdf = () => {
    if (submissionResult?.signedPdfUrl) {
      window.open(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}${submissionResult.signedPdfUrl}`, '_blank')
    }
  }

  if (submissionResult?.success) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Contract Signed Successfully!
            </h2>
            <p className="text-gray-600 mb-6">
              Your contract has been digitally signed and a PDF has been generated.
            </p>
            <button
              onClick={handleDownloadPdf}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 mb-4"
            >
              Download Signed PDF
            </button>
            <button
              onClick={() => window.location.href = '/'}
              className="w-full bg-gray-600 text-white py-3 px-4 rounded-lg hover:bg-gray-700 transition-colors duration-200"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {/* Header */}
          <div className="bg-blue-600 text-white p-6">
            <h1 className="text-3xl font-bold">Contract Agreement</h1>
            <p className="text-blue-100 mt-2">Contract ID: {contractId}</p>
          </div>

          {/* Contract Details */}
          <div className="p-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Contract Details</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Company Name
                  </label>
                  <div className="p-3 bg-gray-50 rounded-lg border">
                    {contractData.companyName}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Price
                  </label>
                  <div className="p-3 bg-gray-50 rounded-lg border">
                    ${contractData.price.toLocaleString()}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Validity Date
                  </label>
                  <div className="p-3 bg-gray-50 rounded-lg border">
                    {contractData.validityDate}
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Amount
                  </label>
                  <div className="p-3 bg-gray-50 rounded-lg border">
                    ${contractData.amount.toLocaleString()}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Non-compliance Fee
                  </label>
                  <div className="p-3 bg-gray-50 rounded-lg border">
                    ${contractData.noncomplianceFee.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>

            {/* Signature Section */}
            <div className="border-t pt-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Digital Signature</h3>
              <p className="text-gray-600 mb-4">
                Please sign below to agree to the terms of this contract.
              </p>
              
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 mb-4">
                <SignaturePad
                  ref={signaturePadRef}
                  canvasProps={{
                    className: 'w-full h-48 border border-gray-300 rounded-lg bg-white',
                    style: { touchAction: 'none' }
                  }}
                />
              </div>
              
              <div className="flex gap-4 mb-6">
                <button
                  onClick={handleClearSignature}
                  className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors duration-200"
                >
                  Clear Signature
                </button>
              </div>

              {/* Submit Button */}
              <button
                onClick={handleSubmitSignature}
                disabled={isSubmitting}
                className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 disabled:bg-gray-400 transition-colors duration-200"
              >
                {isSubmitting ? 'Processing...' : 'Sign Contract'}
              </button>

              {/* Error Message */}
              {submissionResult?.error && (
                <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-600">{submissionResult.error}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
