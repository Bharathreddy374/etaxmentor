'use client'

import { useState, useEffect, use } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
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
  Upload,
  Edit,
  Save,
  X,
  ChevronRight,
  ClipboardCheck,
  FileCheck,
  IndianRupee
} from 'lucide-react'
import { Card, CardContent, Button, Input } from '@/components/ui'

interface FilingData {
  id: string
  type: 'ITR' | 'GST'  // Type of filing (ITR or GST)
  filingType: string
  assessmentYear: string
  financialYear: string
  status: string
  createdAt: string
  updatedAt: string
  
  // Income details
  totalIncome: number | null
  taxableIncome: number | null
  taxPayable: number | null
  taxPaid: number | null
  refundDue: number | null
  
  // Timestamps
  submittedAt: string | null
  filedAt: string | null
  acknowledgementNumber: string | null
  
  // Notes
  caNotes: string | null
  internalNotes: string | null
  
  // User info
  user: {
    id: string
    name: string
    email: string
    phone: string | null
  }
  
  // Documents
  documents: {
    id: string
    documentType: string
    fileName: string
    fileUrl: string
    uploadedAt: string
    status: string
  }[]
}

const STATUS_OPTIONS = [
  { value: 'DOCUMENTS_PENDING', label: 'Documents Pending', color: 'yellow' },
  { value: 'UNDER_REVIEW', label: 'Under Review', color: 'blue' },
  { value: 'IN_PROGRESS', label: 'In Progress', color: 'purple' },
  { value: 'CLARIFICATION_NEEDED', label: 'Clarification Needed', color: 'orange' },
  { value: 'READY_FOR_FILING', label: 'Ready for Filing', color: 'teal' },
  { value: 'FILED', label: 'Filed', color: 'green' },
  { value: 'COMPLETED', label: 'Completed', color: 'green' },
  { value: 'REJECTED', label: 'Rejected', color: 'red' },
]

const getStatusColor = (color: string) => {
  const colors: Record<string, string> = {
    yellow: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    blue: 'bg-blue-100 text-blue-700 border-blue-200',
    purple: 'bg-purple-100 text-purple-700 border-purple-200',
    orange: 'bg-orange-100 text-orange-700 border-orange-200',
    teal: 'bg-teal-100 text-teal-700 border-teal-200',
    green: 'bg-green-100 text-green-700 border-green-200',
    red: 'bg-red-100 text-red-700 border-red-200',
    gray: 'bg-gray-100 text-gray-700 border-gray-200',
  }
  return colors[color] || colors.gray
}

export default function FilingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const router = useRouter()
  const searchParams = useSearchParams()
  const filingTypeParam = searchParams.get('type') // 'ITR' or 'GST'
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [filing, setFiling] = useState<FilingData | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  
  // Edit form
  const [editForm, setEditForm] = useState({
    status: '',
    totalIncome: '',
    taxableIncome: '',
    taxPayable: '',
    taxPaid: '',
    refundDue: '',
    caNotes: '',
    internalNotes: '',
    acknowledgementNumber: '',
  })

  // Status update modal
  const [showStatusModal, setShowStatusModal] = useState(false)
  const [newStatus, setNewStatus] = useState('')
  const [statusNote, setStatusNote] = useState('')

  useEffect(() => {
    fetchFilingDetails()
  }, [resolvedParams.id, filingTypeParam])

  const fetchFilingDetails = async () => {
    try {
      setLoading(true)

      // Add type parameter to help API find the correct filing faster
      const typeParam = filingTypeParam ? `?type=${filingTypeParam}` : ''
      const res = await fetch(`/api/ca/filings/${resolvedParams.id}${typeParam}`, {
        credentials: 'include'  // Send cookies for authentication
      })

      if (!res.ok) {
        throw new Error('Failed to fetch filing details')
      }

      const data = await res.json()
      setFiling(data.filing)
      
      // Initialize edit form
      if (data.filing) {
        setEditForm({
          status: data.filing.status || '',
          totalIncome: data.filing.totalIncome?.toString() || '',
          taxableIncome: data.filing.taxableIncome?.toString() || '',
          taxPayable: data.filing.taxPayable?.toString() || '',
          taxPaid: data.filing.taxPaid?.toString() || '',
          refundDue: data.filing.refundDue?.toString() || '',
          caNotes: data.filing.caNotes || '',
          internalNotes: data.filing.internalNotes || '',
          acknowledgementNumber: data.filing.acknowledgementNumber || '',
        })
      }
    } catch (err) {
      console.error('Error fetching filing:', err)
      setError('Failed to load filing details')
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    try {
      setSaving(true)

      const res = await fetch(`/api/ca/filings/${resolvedParams.id}`, {
        method: 'PUT',
        credentials: 'include',  // Send cookies for authentication
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          totalIncome: editForm.totalIncome ? parseFloat(editForm.totalIncome) : null,
          taxableIncome: editForm.taxableIncome ? parseFloat(editForm.taxableIncome) : null,
          taxPayable: editForm.taxPayable ? parseFloat(editForm.taxPayable) : null,
          taxPaid: editForm.taxPaid ? parseFloat(editForm.taxPaid) : null,
          refundDue: editForm.refundDue ? parseFloat(editForm.refundDue) : null,
          caNotes: editForm.caNotes || null,
          internalNotes: editForm.internalNotes || null,
          acknowledgementNumber: editForm.acknowledgementNumber || null,
          filingType: filing?.type,  // Pass the filing type so API knows which table to update
        }),
      })

      if (!res.ok) {
        throw new Error('Failed to save changes')
      }

      await fetchFilingDetails()
      setIsEditing(false)
    } catch (err) {
      console.error('Error saving:', err)
      setError('Failed to save changes')
    } finally {
      setSaving(false)
    }
  }

  const handleStatusUpdate = async () => {
    if (!newStatus) return

    try {
      setSaving(true)

      const res = await fetch(`/api/ca/filings/${resolvedParams.id}/status`, {
        method: 'PUT',
        credentials: 'include',  // Send cookies for authentication
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          status: newStatus,
          note: statusNote || null,
          filingType: filing?.type,  // Pass the filing type so API knows which table to update
        }),
      })

      if (!res.ok) {
        throw new Error('Failed to update status')
      }

      await fetchFilingDetails()
      setShowStatusModal(false)
      setNewStatus('')
      setStatusNote('')
    } catch (err) {
      console.error('Error updating status:', err)
      setError('Failed to update status')
    } finally {
      setSaving(false)
    }
  }

  const currentStatus = STATUS_OPTIONS.find(s => s.value === filing?.status)

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-teal-600" />
          <p className="text-gray-600">Loading filing details...</p>
        </div>
      </div>
    )
  }

  if (error || !filing) {
    return (
      <div className="p-6">
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-red-600" />
          <p className="text-red-700">{error || 'Filing not found'}</p>
        </div>
        <Button variant="outline" className="mt-4" onClick={() => router.back()}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Go Back
        </Button>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => router.back()}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className={`px-2 py-0.5 text-xs font-semibold rounded ${
                filing.type === 'GST' 
                  ? 'bg-purple-100 text-purple-700' 
                  : 'bg-blue-100 text-blue-700'
              }`}>
                {filing.type}
              </span>
              <h1 className="text-2xl font-bold text-gray-900">
                {filing.filingType} - AY {filing.assessmentYear}
              </h1>
            </div>
            <p className="text-gray-600">FY {filing.financialYear} • Filing ID: {filing.id.slice(0, 8)}...</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className={`px-4 py-2 rounded-full font-medium border ${getStatusColor(currentStatus?.color || 'gray')}`}>
            {currentStatus?.label || filing.status}
          </span>
          <Button onClick={() => setShowStatusModal(true)}>
            Update Status
          </Button>
        </div>
      </div>

      {/* Progress Tracker */}
      <Card>
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Filing Progress</h3>
          <div className="flex items-center justify-between">
            {[
              { status: 'DOCUMENTS_PENDING', label: 'Documents', icon: Upload },
              { status: 'UNDER_REVIEW', label: 'Review', icon: Eye },
              { status: 'IN_PROGRESS', label: 'Processing', icon: Clock },
              { status: 'READY_FOR_FILING', label: 'Ready', icon: FileCheck },
              { status: 'FILED', label: 'Filed', icon: ClipboardCheck },
              { status: 'COMPLETED', label: 'Completed', icon: CheckCircle },
            ].map((step, index, arr) => {
              const statusIndex = STATUS_OPTIONS.findIndex(s => s.value === filing.status)
              const stepIndex = STATUS_OPTIONS.findIndex(s => s.value === step.status)
              const isCompleted = stepIndex < statusIndex || filing.status === 'COMPLETED'
              const isCurrent = step.status === filing.status
              
              return (
                <div key={step.status} className="flex items-center">
                  <div className={`flex flex-col items-center ${index > 0 ? 'ml-4' : ''}`}>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      isCompleted ? 'bg-green-100' : isCurrent ? 'bg-teal-100' : 'bg-gray-100'
                    }`}>
                      <step.icon className={`w-5 h-5 ${
                        isCompleted ? 'text-green-600' : isCurrent ? 'text-teal-600' : 'text-gray-400'
                      }`} />
                    </div>
                    <p className={`text-xs mt-2 ${
                      isCurrent ? 'text-teal-600 font-medium' : 'text-gray-500'
                    }`}>{step.label}</p>
                  </div>
                  {index < arr.length - 1 && (
                    <div className={`w-12 h-0.5 mx-2 ${
                      isCompleted ? 'bg-green-400' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Client Info */}
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Client Information</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-700 rounded-full flex items-center justify-center">
                  <span className="text-lg font-bold text-white">
                    {filing.user.name?.split(' ').map(n => n[0]).join('') || '?'}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{filing.user.name}</p>
                  <p className="text-sm text-gray-500">Client</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Mail className="w-4 h-4" />
                <span className="text-sm">{filing.user.email}</span>
              </div>
              {filing.user.phone && (
                <div className="flex items-center gap-2 text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">{filing.user.phone}</span>
                </div>
              )}
              <div className="pt-4 border-t">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full"
                  onClick={() => router.push(`/ca/clients/${filing.user.id}`)}
                >
                  View Full Profile
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Filing Details */}
        <Card className="lg:col-span-2">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Filing Details</h3>
              {!isEditing ? (
                <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              ) : (
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => setIsEditing(false)}>
                    Cancel
                  </Button>
                  <Button size="sm" onClick={handleSave} disabled={saving}>
                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                    Save
                  </Button>
                </div>
              )}
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">Total Income</label>
                  {isEditing ? (
                    <Input
                      type="number"
                      value={editForm.totalIncome}
                      onChange={(e) => setEditForm({ ...editForm, totalIncome: e.target.value })}
                      placeholder="Enter total income"
                    />
                  ) : (
                    <p className="text-lg font-semibold text-gray-900">
                      {filing.totalIncome ? `₹${filing.totalIncome.toLocaleString('en-IN')}` : '-'}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">Taxable Income</label>
                  {isEditing ? (
                    <Input
                      type="number"
                      value={editForm.taxableIncome}
                      onChange={(e) => setEditForm({ ...editForm, taxableIncome: e.target.value })}
                      placeholder="Enter taxable income"
                    />
                  ) : (
                    <p className="text-lg font-semibold text-gray-900">
                      {filing.taxableIncome ? `₹${filing.taxableIncome.toLocaleString('en-IN')}` : '-'}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">Tax Payable</label>
                  {isEditing ? (
                    <Input
                      type="number"
                      value={editForm.taxPayable}
                      onChange={(e) => setEditForm({ ...editForm, taxPayable: e.target.value })}
                      placeholder="Enter tax payable"
                    />
                  ) : (
                    <p className="text-lg font-semibold text-red-600">
                      {filing.taxPayable ? `₹${filing.taxPayable.toLocaleString('en-IN')}` : '-'}
                    </p>
                  )}
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">Tax Paid (TDS/Advance)</label>
                  {isEditing ? (
                    <Input
                      type="number"
                      value={editForm.taxPaid}
                      onChange={(e) => setEditForm({ ...editForm, taxPaid: e.target.value })}
                      placeholder="Enter tax paid"
                    />
                  ) : (
                    <p className="text-lg font-semibold text-gray-900">
                      {filing.taxPaid ? `₹${filing.taxPaid.toLocaleString('en-IN')}` : '-'}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">Refund Due</label>
                  {isEditing ? (
                    <Input
                      type="number"
                      value={editForm.refundDue}
                      onChange={(e) => setEditForm({ ...editForm, refundDue: e.target.value })}
                      placeholder="Enter refund amount"
                    />
                  ) : (
                    <p className="text-lg font-semibold text-green-600">
                      {filing.refundDue ? `₹${filing.refundDue.toLocaleString('en-IN')}` : '-'}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">Acknowledgement Number</label>
                  {isEditing ? (
                    <Input
                      value={editForm.acknowledgementNumber}
                      onChange={(e) => setEditForm({ ...editForm, acknowledgementNumber: e.target.value })}
                      placeholder="Enter ack number after filing"
                    />
                  ) : (
                    <p className="text-lg font-semibold text-gray-900">
                      {filing.acknowledgementNumber || '-'}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Documents Section */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Client Documents</h3>
            <Button variant="outline" size="sm" onClick={() => router.push(`/ca/clients/${filing.user.id}`)}>
              Request More Documents
            </Button>
          </div>
          
          {filing.documents.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg">
              <Upload className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No documents uploaded yet</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filing.documents.map((doc) => (
                <div key={doc.id} className="p-4 border rounded-lg hover:border-teal-300 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-teal-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{doc.documentType.replace(/_/g, ' ')}</p>
                        <p className="text-xs text-gray-500 truncate max-w-[150px]">{doc.fileName}</p>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <button className="p-1.5 hover:bg-gray-100 rounded">
                        <Eye className="w-4 h-4 text-gray-500" />
                      </button>
                      <button className="p-1.5 hover:bg-gray-100 rounded">
                        <Download className="w-4 h-4 text-gray-500" />
                      </button>
                    </div>
                  </div>
                  <div className="mt-3 pt-2 border-t flex items-center justify-between">
                    <span className="text-xs text-gray-500">
                      {new Date(doc.uploadedAt).toLocaleDateString('en-IN')}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      doc.status === 'VERIFIED' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {doc.status === 'VERIFIED' ? 'Verified' : 'Pending'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Notes Section */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Notes for Client</h3>
            {isEditing ? (
              <textarea
                className="w-full px-3 py-2 border border-gray-300 rounded-lg min-h-32 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                value={editForm.caNotes}
                onChange={(e) => setEditForm({ ...editForm, caNotes: e.target.value })}
                placeholder="Notes visible to the client..."
              />
            ) : (
              <p className="text-gray-700 whitespace-pre-wrap">
                {filing.caNotes || 'No notes added yet.'}
              </p>
            )}
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Internal Notes</h3>
            {isEditing ? (
              <textarea
                className="w-full px-3 py-2 border border-gray-300 rounded-lg min-h-32 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                value={editForm.internalNotes}
                onChange={(e) => setEditForm({ ...editForm, internalNotes: e.target.value })}
                placeholder="Private notes (not visible to client)..."
              />
            ) : (
              <p className="text-gray-700 whitespace-pre-wrap">
                {filing.internalNotes || 'No internal notes.'}
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Timeline */}
      <Card>
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Timeline</h3>
          <div className="space-y-4">
            {[
              { label: 'Filing Created', date: filing.createdAt },
              filing.submittedAt && { label: 'Submitted for Review', date: filing.submittedAt },
              filing.filedAt && { label: 'Filed with IT Dept', date: filing.filedAt },
              { label: 'Last Updated', date: filing.updatedAt },
            ].filter(Boolean).map((item, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="w-3 h-3 bg-teal-500 rounded-full" />
                <div>
                  <p className="font-medium text-gray-900">{(item as any).label}</p>
                  <p className="text-sm text-gray-500">
                    {new Date((item as any).date).toLocaleString('en-IN', {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Status Update Modal */}
      {showStatusModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full mx-4">
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="text-lg font-semibold text-gray-900">Update Filing Status</h3>
              <button 
                onClick={() => setShowStatusModal(false)}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  New Status
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {STATUS_OPTIONS.map((status) => (
                    <button
                      key={status.value}
                      onClick={() => setNewStatus(status.value)}
                      className={`p-2 text-sm rounded-lg border transition-colors ${
                        newStatus === status.value
                          ? getStatusColor(status.color) + ' border-2'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {status.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Note (Optional)
                </label>
                <textarea
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  rows={3}
                  placeholder="Add a note about this status change..."
                  value={statusNote}
                  onChange={(e) => setStatusNote(e.target.value)}
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 p-4 border-t bg-gray-50 rounded-b-xl">
              <Button variant="outline" onClick={() => setShowStatusModal(false)}>
                Cancel
              </Button>
              <Button 
                onClick={handleStatusUpdate}
                disabled={!newStatus || saving}
              >
                {saving ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <CheckCircle className="w-4 h-4 mr-2" />
                )}
                Update Status
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
