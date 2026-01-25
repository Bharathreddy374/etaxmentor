'use client'

import { useState, useEffect, use } from 'react'
import { useRouter } from 'next/navigation'
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  FileText,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  Loader2,
  Download,
  Eye,
  MessageSquare,
  Send,
  Plus,
  X,
  Upload,
  ExternalLink
} from 'lucide-react'
import { Card, CardContent, Button, Input } from '@/components/ui'

interface ClientFiling {
  id: string
  type: 'ITR' | 'GST'
  filingType: string
  assessmentYear?: string
  financialYear: string
  gstin?: string
  period?: string
  status: string
  createdAt: string
  updatedAt: string
}

interface ClientDocument {
  id: string
  documentType: string
  fileName: string
  fileUrl: string
  uploadedAt: string
  status: string
}

interface ClientData {
  id: string
  name: string
  email: string
  phone: string | null
  pan: string | null
  createdAt: string
  filings: ClientFiling[]
  documents: ClientDocument[]
}

interface DocumentRequest {
  id: string
  documentType: string
  message: string
  status: 'PENDING' | 'UPLOADED' | 'CANCELLED'
  createdAt: string
}

const DOCUMENT_TYPES = [
  { value: 'FORM_16', label: 'Form 16' },
  { value: 'FORM_16A', label: 'Form 16A' },
  { value: 'FORM_26AS', label: 'Form 26AS' },
  { value: 'AIS', label: 'Annual Information Statement' },
  { value: 'BANK_STATEMENT', label: 'Bank Statement' },
  { value: 'INVESTMENT_PROOF', label: 'Investment Proof' },
  { value: 'RENT_RECEIPT', label: 'Rent Receipt' },
  { value: 'HOME_LOAN', label: 'Home Loan Statement' },
  { value: 'CAPITAL_GAINS', label: 'Capital Gains Statement' },
  { value: 'OTHER', label: 'Other Document' },
]

const STATUS_CONFIG: Record<string, { label: string; color: string; bgColor: string }> = {
  DRAFT: { label: 'Draft', color: 'text-gray-700', bgColor: 'bg-gray-100' },
  CA_ASSIGNED: { label: 'CA Assigned', color: 'text-blue-700', bgColor: 'bg-blue-100' },
  DOCUMENTS_PENDING: { label: 'Docs Pending', color: 'text-yellow-700', bgColor: 'bg-yellow-100' },
  UNDER_REVIEW: { label: 'Under Review', color: 'text-blue-700', bgColor: 'bg-blue-100' },
  PROCESSING: { label: 'Processing', color: 'text-purple-700', bgColor: 'bg-purple-100' },
  IN_PROGRESS: { label: 'In Progress', color: 'text-purple-700', bgColor: 'bg-purple-100' },
  VERIFICATION_PENDING: { label: 'Verification Pending', color: 'text-orange-700', bgColor: 'bg-orange-100' },
  CLARIFICATION_NEEDED: { label: 'Needs Clarification', color: 'text-orange-700', bgColor: 'bg-orange-100' },
  READY_FOR_FILING: { label: 'Ready to File', color: 'text-teal-700', bgColor: 'bg-teal-100' },
  FILED: { label: 'Filed', color: 'text-green-700', bgColor: 'bg-green-100' },
  COMPLETED: { label: 'Completed', color: 'text-green-700', bgColor: 'bg-green-100' },
  REJECTED: { label: 'Rejected', color: 'text-red-700', bgColor: 'bg-red-100' },
}

export default function ClientDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [client, setClient] = useState<ClientData | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'filings' | 'documents' | 'requests'>('filings')
  
  // Document request modal
  const [showRequestModal, setShowRequestModal] = useState(false)
  const [requestForm, setRequestForm] = useState({
    documentType: '',
    message: '',
  })
  const [sendingRequest, setSendingRequest] = useState(false)
  const [documentRequests, setDocumentRequests] = useState<DocumentRequest[]>([])

  useEffect(() => {
    if (resolvedParams.id) {
      fetchClientDetails()
      fetchDocumentRequests()
    }
  }, [resolvedParams.id])

  const fetchClientDetails = async () => {
    try {
      setLoading(true)
      setError(null)

      const res = await fetch(`/api/ca/clients/${resolvedParams.id}`, {
        credentials: 'include'  // Send cookies for authentication
      })

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}))
        throw new Error(errorData.error || 'Failed to fetch client details')
      }

      const data = await res.json()
      if (!data.client) {
        throw new Error('No client data returned')
      }
      setClient(data.client)
    } catch (err) {
      console.error('Error fetching client:', err)
      setError(err instanceof Error ? err.message : 'Failed to load client details')
    } finally {
      setLoading(false)
    }
  }

  const fetchDocumentRequests = async () => {
    try {
      const res = await fetch(`/api/ca/clients/${resolvedParams.id}/document-requests`, {
        credentials: 'include'  // Send cookies for authentication
      })

      if (res.ok) {
        const data = await res.json()
        setDocumentRequests(data.requests || [])
      }
    } catch (err) {
      console.error('Error fetching document requests:', err)
    }
  }

  const sendDocumentRequest = async () => {
    if (!requestForm.documentType) return

    try {
      setSendingRequest(true)

      const res = await fetch(`/api/ca/clients/${resolvedParams.id}/document-requests`, {
        method: 'POST',
        credentials: 'include',  // Send cookies for authentication
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestForm),
      })

      if (!res.ok) {
        throw new Error('Failed to send request')
      }

      setShowRequestModal(false)
      setRequestForm({ documentType: '', message: '' })
      fetchDocumentRequests()
    } catch (err) {
      console.error('Error sending request:', err)
    } finally {
      setSendingRequest(false)
    }
  }

  const getStatusConfig = (status: string) => {
    return STATUS_CONFIG[status] || STATUS_CONFIG.DRAFT
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-teal-600" />
          <p className="text-gray-600">Loading client details...</p>
        </div>
      </div>
    )
  }

  if (error || !client) {
    return (
      <div className="p-6">
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-red-600" />
          <p className="text-red-700">{error || 'Client not found'}</p>
        </div>
        <Button variant="outline" className="mt-4" onClick={() => router.back()}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Go Back
        </Button>
      </div>
    )
  }

  const activeFilings = client.filings?.filter(f => 
    !['COMPLETED', 'REJECTED', 'FILED'].includes(f.status)
  ).length || 0

  const completedFilings = client.filings?.filter(f => 
    ['COMPLETED', 'FILED'].includes(f.status)
  ).length || 0

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => router.back()}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Client Details</h1>
          <p className="text-gray-600">View and manage client information</p>
        </div>
      </div>

      {/* Client Info Card */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-start gap-6">
            <div className="w-20 h-20 bg-gradient-to-br from-teal-500 to-teal-700 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-3xl font-bold text-white">
                {client.name?.split(' ').map(n => n[0]).join('') || '?'}
              </span>
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{client.name}</h2>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="flex items-center gap-2 text-gray-600">
                  <Mail className="w-4 h-4" />
                  <span>{client.email}</span>
                </div>
                {client.phone && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <Phone className="w-4 h-4" />
                    <span>{client.phone}</span>
                  </div>
                )}
                {client.pan && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <User className="w-4 h-4" />
                    <span>PAN: {client.pan}</span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>Client since {new Date(client.createdAt).toLocaleDateString('en-IN', {
                    month: 'short',
                    year: 'numeric'
                  })}</span>
                </div>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-blue-600">{activeFilings}</p>
                <p className="text-sm text-gray-600">Active</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-green-600">{completedFilings}</p>
                <p className="text-sm text-gray-600">Completed</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="flex gap-3">
        <Button onClick={() => setShowRequestModal(true)}>
          <Upload className="w-4 h-4 mr-2" />
          Request Document
        </Button>
        <Button variant="outline">
          <MessageSquare className="w-4 h-4 mr-2" />
          Send Message
        </Button>
        <Button variant="outline">
          <Calendar className="w-4 h-4 mr-2" />
          Schedule Call
        </Button>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex gap-6">
          {[
            { id: 'filings', label: 'Filings', count: client.filings?.length || 0 },
            { id: 'documents', label: 'Documents', count: client.documents?.length || 0 },
            { id: 'requests', label: 'Doc Requests', count: documentRequests.length },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-3 px-1 border-b-2 font-medium text-sm flex items-center gap-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-teal-600 text-teal-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.label}
              <span className={`px-2 py-0.5 rounded-full text-xs ${
                activeTab === tab.id ? 'bg-teal-100 text-teal-700' : 'bg-gray-100 text-gray-600'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'filings' && (
        <div className="space-y-4">
          {client.filings?.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No filings yet</p>
              </CardContent>
            </Card>
          ) : (
            client.filings?.map((filing) => {
              const statusConfig = getStatusConfig(filing.status)
              const isITR = filing.type === 'ITR'
              return (
                <Card key={filing.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${isITR ? 'bg-blue-100' : 'bg-purple-100'}`}>
                          <FileText className={`w-6 h-6 ${isITR ? 'text-blue-600' : 'text-purple-600'}`} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-0.5 rounded text-xs font-medium ${isITR ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>
                              {filing.type}
                            </span>
                            <h4 className="font-semibold text-gray-900">
                              {filing.filingType}
                            </h4>
                          </div>
                          <p className="text-sm text-gray-600">
                            {isITR 
                              ? `AY ${filing.assessmentYear} | FY ${filing.financialYear}`
                              : `${filing.period} | FY ${filing.financialYear}`
                            }
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusConfig.bgColor} ${statusConfig.color}`}>
                          {statusConfig.label}
                        </span>
                        <div className="text-right text-sm text-gray-500">
                          <p>Updated</p>
                          <p>{new Date(filing.updatedAt).toLocaleDateString('en-IN')}</p>
                        </div>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => router.push(`/ca/filings/${filing.id}?type=${filing.type}`)}
                        >
                          <Eye className="w-4 h-4 mr-1" />
                          View
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })
          )}
        </div>
      )}

      {activeTab === 'documents' && (
        <div className="space-y-4">
          {client.documents?.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <Upload className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No documents uploaded yet</p>
                <Button variant="outline" className="mt-4" onClick={() => setShowRequestModal(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Request Document
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {client.documents?.map((doc) => (
                <Card key={doc.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                          <FileText className="w-5 h-5 text-teal-600" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{doc.documentType.replace(/_/g, ' ')}</h4>
                          <p className="text-sm text-gray-500 truncate max-w-[200px]">{doc.fileName}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button 
                          className="p-2 hover:bg-gray-100 rounded-lg"
                          title="View document"
                        >
                          <Eye className="w-4 h-4 text-gray-600" />
                        </button>
                        <button 
                          className="p-2 hover:bg-gray-100 rounded-lg"
                          title="Download"
                        >
                          <Download className="w-4 h-4 text-gray-600" />
                        </button>
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between text-sm">
                      <span className="text-gray-500">
                        Uploaded {new Date(doc.uploadedAt).toLocaleDateString('en-IN')}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-xs ${
                        doc.status === 'VERIFIED' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {doc.status === 'VERIFIED' ? 'Verified' : 'Pending Review'}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'requests' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <Button onClick={() => setShowRequestModal(true)}>
              <Plus className="w-4 h-4 mr-2" />
              New Request
            </Button>
          </div>
          {documentRequests.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <Send className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No document requests sent</p>
              </CardContent>
            </Card>
          ) : (
            documentRequests.map((request) => (
              <Card key={request.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        request.status === 'UPLOADED' 
                          ? 'bg-green-100' 
                          : request.status === 'CANCELLED'
                          ? 'bg-red-100'
                          : 'bg-yellow-100'
                      }`}>
                        {request.status === 'UPLOADED' ? (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        ) : request.status === 'CANCELLED' ? (
                          <X className="w-5 h-5 text-red-600" />
                        ) : (
                          <Clock className="w-5 h-5 text-yellow-600" />
                        )}
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">
                          {DOCUMENT_TYPES.find(d => d.value === request.documentType)?.label || request.documentType}
                        </h4>
                        {request.message && (
                          <p className="text-sm text-gray-500">{request.message}</p>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        request.status === 'UPLOADED' 
                          ? 'bg-green-100 text-green-700' 
                          : request.status === 'CANCELLED'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {request.status === 'UPLOADED' ? 'Uploaded' : request.status === 'CANCELLED' ? 'Cancelled' : 'Pending'}
                      </span>
                      <p className="text-xs text-gray-500 mt-1">
                        Requested {new Date(request.createdAt).toLocaleDateString('en-IN')}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      )}

      {/* Document Request Modal */}
      {showRequestModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full mx-4">
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="text-lg font-semibold text-gray-900">Request Document</h3>
              <button 
                onClick={() => setShowRequestModal(false)}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Document Type *
                </label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  value={requestForm.documentType}
                  onChange={(e) => setRequestForm({ ...requestForm, documentType: e.target.value })}
                >
                  <option value="">Select document type</option>
                  {DOCUMENT_TYPES.map((type) => (
                    <option key={type.value} value={type.value}>{type.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Message (Optional)
                </label>
                <textarea
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  rows={3}
                  placeholder="Add any specific instructions for the client..."
                  value={requestForm.message}
                  onChange={(e) => setRequestForm({ ...requestForm, message: e.target.value })}
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 p-4 border-t bg-gray-50 rounded-b-xl">
              <Button variant="outline" onClick={() => setShowRequestModal(false)}>
                Cancel
              </Button>
              <Button 
                onClick={sendDocumentRequest}
                disabled={!requestForm.documentType || sendingRequest}
              >
                {sendingRequest ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <Send className="w-4 h-4 mr-2" />
                )}
                Send Request
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
