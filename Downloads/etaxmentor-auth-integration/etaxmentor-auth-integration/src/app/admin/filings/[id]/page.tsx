'use client'

import { useState, useEffect, use } from 'react'
import { useRouter } from 'next/navigation'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  Button,
  Badge,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui'
import {
  ArrowLeft,
  User,
  FileText,
  Calendar,
  IndianRupee,
  UserCheck,
  Clock,
  CheckCircle,
  AlertCircle,
  Download,
  RefreshCw,
  Mail,
  Phone,
  Star,
  Briefcase,
  Check,
  X,
  AlertTriangle,
  Eye,
  FileCheck,
  FileClock,
  FileX,
} from 'lucide-react'

interface Filing {
  id: string
  type: 'ITR' | 'GST'
  assessmentYear?: string
  filingType?: string
  returnType?: string
  period?: string
  status: string
  amount?: number
  createdAt: string
  updatedAt: string
  assignedAt?: string
  user: {
    id: string
    name: string
    email: string
    phone?: string
  }
  assignedCA?: {
    id: string
    name: string
    email: string
  }
}

interface Document {
  id: string
  type: string
  fileName: string
  status: string
  createdAt: string
}

interface AvailableCA {
  id: string
  name: string
  email: string
  caProfile?: {
    specializations: string[]
    experience: number
    rating?: number
    completedFilings?: number
  }
}

const STATUS_OPTIONS = [
  { value: 'PENDING', label: 'Pending', color: 'bg-yellow-100 text-yellow-800', icon: Clock },
  { value: 'DOCUMENTS_REQUIRED', label: 'Documents Required', color: 'bg-orange-100 text-orange-800', icon: FileText },
  { value: 'CA_ASSIGNED', label: 'CA Assigned', color: 'bg-blue-100 text-blue-800', icon: UserCheck },
  { value: 'IN_PROGRESS', label: 'In Progress', color: 'bg-indigo-100 text-indigo-800', icon: RefreshCw },
  { value: 'UNDER_REVIEW', label: 'Under Review', color: 'bg-purple-100 text-purple-800', icon: Eye },
  { value: 'COMPLETED', label: 'Completed', color: 'bg-green-100 text-green-800', icon: CheckCircle },
  { value: 'FILED', label: 'Filed', color: 'bg-emerald-100 text-emerald-800', icon: FileCheck },
  { value: 'REJECTED', label: 'Rejected', color: 'bg-red-100 text-red-800', icon: X },
]

const DOC_STATUS_OPTIONS = [
  { value: 'PENDING', label: 'Pending Review', color: 'bg-yellow-100 text-yellow-800', icon: FileClock },
  { value: 'VERIFIED', label: 'Verified', color: 'bg-green-100 text-green-800', icon: FileCheck },
  { value: 'REJECTED', label: 'Rejected', color: 'bg-red-100 text-red-800', icon: FileX },
]

const getStatusColor = (status: string) => {
  switch (status?.toUpperCase()) {
    case 'COMPLETED':
    case 'FILED':
      return 'bg-green-100 text-green-800'
    case 'IN_PROGRESS':
    case 'CA_ASSIGNED':
    case 'UNDER_REVIEW':
      return 'bg-blue-100 text-blue-800'
    case 'PENDING':
    case 'DRAFT':
      return 'bg-yellow-100 text-yellow-800'
    case 'REJECTED':
    case 'CANCELLED':
      return 'bg-red-100 text-red-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function AdminFilingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const router = useRouter()
  const [filing, setFiling] = useState<Filing | null>(null)
  const [documents, setDocuments] = useState<Document[]>([])
  const [availableCAs, setAvailableCAs] = useState<AvailableCA[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [selectedCA, setSelectedCA] = useState<string>('')
  const [selectedStatus, setSelectedStatus] = useState<string>('')
  
  // Dialog states
  const [showAssignCADialog, setShowAssignCADialog] = useState(false)
  const [showStatusDialog, setShowStatusDialog] = useState(false)
  const [showDocStatusDialog, setShowDocStatusDialog] = useState(false)
  const [selectedDocId, setSelectedDocId] = useState<string>('')
  const [selectedDocStatus, setSelectedDocStatus] = useState<string>('')
  const [statusNote, setStatusNote] = useState('')
  const [pendingStatus, setPendingStatus] = useState<string>('')

  useEffect(() => {
    fetchFilingDetails()
  }, [resolvedParams.id])

  const fetchFilingDetails = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`/api/admin/filings/${resolvedParams.id}`, {
        headers: { Authorization: `Bearer ${token}` },
        credentials: 'include',
      })
      if (response.ok) {
        const data = await response.json()
        setFiling(data.filing)
        setDocuments(data.documents || [])
        setAvailableCAs(data.availableCAs || [])
        setSelectedCA(data.filing.assignedCA?.id || '')
        setSelectedStatus(data.filing.status)
      }
    } catch (error) {
      console.error('Error fetching filing details:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAssignCA = async () => {
    if (!selectedCA) return
    setSaving(true)
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`/api/admin/filings/${resolvedParams.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        credentials: 'include',
        body: JSON.stringify({ assignedCAId: selectedCA }),
      })
      if (response.ok) {
        await fetchFilingDetails()
        setShowAssignCADialog(false)
      }
    } catch (error) {
      console.error('Error assigning CA:', error)
    } finally {
      setSaving(false)
    }
  }

  const handleStatusChange = async (newStatus: string) => {
    setSaving(true)
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`/api/admin/filings/${resolvedParams.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        credentials: 'include',
        body: JSON.stringify({ status: newStatus, statusNote }),
      })
      if (response.ok) {
        await fetchFilingDetails()
        setShowStatusDialog(false)
        setStatusNote('')
        setPendingStatus('')
      }
    } catch (error) {
      console.error('Error updating status:', error)
    } finally {
      setSaving(false)
    }
  }

  const handleDocumentStatusChange = async () => {
    if (!selectedDocId || !selectedDocStatus) return
    setSaving(true)
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`/api/admin/documents/${selectedDocId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        credentials: 'include',
        body: JSON.stringify({ status: selectedDocStatus }),
      })
      if (response.ok) {
        await fetchFilingDetails()
        setShowDocStatusDialog(false)
        setSelectedDocId('')
        setSelectedDocStatus('')
      }
    } catch (error) {
      console.error('Error updating document status:', error)
    } finally {
      setSaving(false)
    }
  }

  const openStatusDialog = (status: string) => {
    setPendingStatus(status)
    setShowStatusDialog(true)
  }

  const openDocStatusDialog = (docId: string, currentStatus: string) => {
    setSelectedDocId(docId)
    setSelectedDocStatus(currentStatus)
    setShowDocStatusDialog(true)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <RefreshCw className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    )
  }

  if (!filing) {
    return (
      <div className="p-6">
        <Card>
          <CardContent className="p-6 text-center">
            <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <h2 className="text-xl font-semibold">Filing Not Found</h2>
            <p className="text-gray-500 mt-2">The requested filing could not be found.</p>
            <Button className="mt-4" onClick={() => router.push('/admin/filings')}>
              Back to Filings
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" onClick={() => router.push('/admin/filings')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-3">
              <FileText className="w-6 h-6" />
              {filing.type} Filing Details
              <Badge className={getStatusColor(filing.status)}>{filing.status}</Badge>
            </h1>
            <p className="text-gray-500">
              {filing.type === 'ITR' ? `AY ${filing.assessmentYear}` : filing.period} • Created {formatDate(filing.createdAt)}
            </p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-blue-100 rounded-full">
                <User className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Client</p>
                <p className="font-semibold">{filing.user.name}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-green-100 rounded-full">
                <IndianRupee className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Amount</p>
                <p className="font-semibold">₹{(filing.amount || 0).toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-purple-100 rounded-full">
                <UserCheck className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Assigned CA</p>
                <p className="font-semibold">{filing.assignedCA?.name || 'Not Assigned'}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-orange-100 rounded-full">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Last Updated</p>
                <p className="font-semibold">{formatDate(filing.updatedAt)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Filing Details */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="details" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="documents">Documents ({documents.length})</TabsTrigger>
              <TabsTrigger value="timeline">Timeline</TabsTrigger>
            </TabsList>

            <TabsContent value="details" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Filing Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Filing Type</p>
                      <p className="font-medium">{filing.type}</p>
                    </div>
                    {filing.type === 'ITR' && (
                      <>
                        <div>
                          <p className="text-sm text-gray-500">Assessment Year</p>
                          <p className="font-medium">{filing.assessmentYear}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">ITR Type</p>
                          <p className="font-medium">{filing.filingType || 'N/A'}</p>
                        </div>
                      </>
                    )}
                    {filing.type === 'GST' && (
                      <>
                        <div>
                          <p className="text-sm text-gray-500">Return Type</p>
                          <p className="font-medium">{filing.returnType}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Period</p>
                          <p className="font-medium">{filing.period}</p>
                        </div>
                      </>
                    )}
                    <div>
                      <p className="text-sm text-gray-500">Created At</p>
                      <p className="font-medium">{formatDate(filing.createdAt)}</p>
                    </div>
                    {filing.assignedAt && (
                      <div>
                        <p className="text-sm text-gray-500">CA Assigned At</p>
                        <p className="font-medium">{formatDate(filing.assignedAt)}</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Client Information */}
              <Card className="mt-4">
                <CardHeader>
                  <CardTitle>Client Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                      <User className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold">{filing.user.name}</p>
                      <p className="text-sm text-gray-500">Client</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="flex items-center space-x-2">
                      <Mail className="w-4 h-4 text-gray-400" />
                      <span className="text-sm">{filing.user.email}</span>
                    </div>
                    {filing.user.phone && (
                      <div className="flex items-center space-x-2">
                        <Phone className="w-4 h-4 text-gray-400" />
                        <span className="text-sm">{filing.user.phone}</span>
                      </div>
                    )}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => router.push(`/admin/users/${filing.user.id}`)}
                  >
                    View Full Profile
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="documents" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Uploaded Documents</CardTitle>
                  <CardDescription>Documents submitted by the client for this filing. Click on a document to update its status.</CardDescription>
                </CardHeader>
                <CardContent>
                  {documents.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
                      <p>No documents uploaded yet</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {documents.map((doc) => (
                        <div
                          key={doc.id}
                          className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                              <FileText className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                              <p className="font-medium">{doc.fileName}</p>
                              <p className="text-sm text-gray-500">{doc.type} • {formatDate(doc.createdAt)}</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-3">
                            <button
                              onClick={() => openDocStatusDialog(doc.id, doc.status)}
                              className={`px-3 py-1 rounded-full text-sm font-medium cursor-pointer hover:opacity-80 transition-opacity ${
                                doc.status === 'VERIFIED' 
                                  ? 'bg-green-100 text-green-800'
                                  : doc.status === 'REJECTED'
                                  ? 'bg-red-100 text-red-800'
                                  : 'bg-yellow-100 text-yellow-800'
                              }`}
                            >
                              {doc.status === 'VERIFIED' && <CheckCircle className="w-3 h-3 inline mr-1" />}
                              {doc.status === 'REJECTED' && <X className="w-3 h-3 inline mr-1" />}
                              {doc.status === 'PENDING' && <Clock className="w-3 h-3 inline mr-1" />}
                              {doc.status}
                            </button>
                            <Button variant="ghost" size="sm">
                              <Download className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="timeline" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Filing Timeline</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium">Filing Created</p>
                        <p className="text-sm text-gray-500">{formatDate(filing.createdAt)}</p>
                      </div>
                    </div>
                    {filing.assignedAt && (
                      <div className="flex items-start space-x-3">
                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                          <UserCheck className="w-4 h-4 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium">CA Assigned - {filing.assignedCA?.name}</p>
                          <p className="text-sm text-gray-500">{formatDate(filing.assignedAt)}</p>
                        </div>
                      </div>
                    )}
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                        <Clock className="w-4 h-4 text-gray-600" />
                      </div>
                      <div>
                        <p className="font-medium">Last Updated</p>
                        <p className="text-sm text-gray-500">{formatDate(filing.updatedAt)}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Column - Actions */}
        <div className="space-y-6">
          {/* Current Status Card */}
          <Card className="border-2 border-blue-200 bg-blue-50/30">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Current Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-4">
                <Badge className={`${getStatusColor(filing.status)} text-sm px-3 py-1`}>
                  {filing.status.replace('_', ' ')}
                </Badge>
              </div>
              <Button 
                className="w-full" 
                onClick={() => setShowStatusDialog(true)}
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Change Status
              </Button>
            </CardContent>
          </Card>

          {/* Assign CA Card */}
          <Card className={`border-2 ${filing.assignedCA ? 'border-green-200 bg-green-50/30' : 'border-orange-200 bg-orange-50/30'}`}>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <UserCheck className="w-5 h-5" />
                CA Expert Assignment
              </CardTitle>
            </CardHeader>
            <CardContent>
              {filing.assignedCA ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-white rounded-lg border">
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                      <User className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{filing.assignedCA.name}</p>
                      <p className="text-sm text-gray-500">{filing.assignedCA.email}</p>
                    </div>
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  </div>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => setShowAssignCADialog(true)}
                  >
                    Reassign to Different CA
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 p-3 bg-orange-100 rounded-lg text-orange-800">
                    <AlertTriangle className="w-5 h-5" />
                    <span className="text-sm font-medium">No CA assigned yet</span>
                  </div>
                  <Button 
                    className="w-full bg-orange-600 hover:bg-orange-700"
                    onClick={() => setShowAssignCADialog(true)}
                  >
                    <UserCheck className="w-4 h-4 mr-2" />
                    Assign CA Expert
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <Mail className="w-4 h-4 mr-2" />
                Email Client
              </Button>
              {filing.assignedCA && (
                <Button variant="outline" className="w-full justify-start">
                  <Mail className="w-4 h-4 mr-2" />
                  Email CA Expert
                </Button>
              )}
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => router.push(`/admin/users/${filing.user.id}`)}
              >
                <User className="w-4 h-4 mr-2" />
                View Client Profile
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Assign CA Dialog */}
      <Dialog open={showAssignCADialog} onOpenChange={setShowAssignCADialog}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <UserCheck className="w-5 h-5" />
              {filing.assignedCA ? 'Reassign CA Expert' : 'Assign CA Expert'}
            </DialogTitle>
            <DialogDescription>
              Select a CA Expert to handle this {filing.type} filing
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-3 py-4">
            {availableCAs.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <User className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No CA Experts available</p>
              </div>
            ) : (
              availableCAs.map((ca) => (
                <div
                  key={ca.id}
                  onClick={() => setSelectedCA(ca.id)}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    selectedCA === ca.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      selectedCA === ca.id ? 'bg-blue-100' : 'bg-gray-100'
                    }`}>
                      <User className={`w-6 h-6 ${selectedCA === ca.id ? 'text-blue-600' : 'text-gray-600'}`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold text-gray-900">{ca.name}</h4>
                        {selectedCA === ca.id && (
                          <CheckCircle className="w-5 h-5 text-blue-500" />
                        )}
                      </div>
                      <p className="text-sm text-gray-500">{ca.email}</p>
                      {ca.caProfile && (
                        <div className="flex items-center gap-4 mt-2">
                          <span className="flex items-center gap-1 text-sm text-gray-600">
                            <Briefcase className="w-4 h-4" />
                            {ca.caProfile.experience} yrs experience
                          </span>
                          {ca.caProfile.rating && (
                            <span className="flex items-center gap-1 text-sm text-gray-600">
                              <Star className="w-4 h-4 text-yellow-500" />
                              {ca.caProfile.rating.toFixed(1)}
                            </span>
                          )}
                          {ca.caProfile.completedFilings && (
                            <span className="flex items-center gap-1 text-sm text-gray-600">
                              <FileCheck className="w-4 h-4 text-green-500" />
                              {ca.caProfile.completedFilings} filings
                            </span>
                          )}
                        </div>
                      )}
                      {ca.caProfile?.specializations && ca.caProfile.specializations.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {ca.caProfile.specializations.slice(0, 3).map((spec, i) => (
                            <Badge key={i} variant="secondary" className="text-xs">
                              {spec}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAssignCADialog(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleAssignCA}
              disabled={!selectedCA || saving}
            >
              {saving ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Assigning...
                </>
              ) : (
                <>
                  <UserCheck className="w-4 h-4 mr-2" />
                  {filing.assignedCA ? 'Reassign CA' : 'Assign CA'}
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Status Change Dialog */}
      <Dialog open={showStatusDialog} onOpenChange={setShowStatusDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <RefreshCw className="w-5 h-5" />
              Update Filing Status
            </DialogTitle>
            <DialogDescription>
              Change the status of this {filing.type} filing
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-3 py-4">
            <p className="text-sm text-gray-600 mb-3">Select new status:</p>
            <div className="grid grid-cols-2 gap-2">
              {STATUS_OPTIONS.map((status) => {
                const Icon = status.icon
                const isSelected = pendingStatus === status.value
                const isCurrent = filing.status === status.value
                return (
                  <button
                    key={status.value}
                    onClick={() => setPendingStatus(status.value)}
                    disabled={isCurrent}
                    className={`p-3 border-2 rounded-lg text-left transition-all ${
                      isSelected
                        ? 'border-blue-500 bg-blue-50'
                        : isCurrent
                        ? 'border-gray-200 bg-gray-100 opacity-50 cursor-not-allowed'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Icon className={`w-4 h-4 ${isSelected ? 'text-blue-600' : 'text-gray-500'}`} />
                      <span className={`text-sm font-medium ${isSelected ? 'text-blue-700' : 'text-gray-700'}`}>
                        {status.label}
                      </span>
                    </div>
                    {isCurrent && (
                      <span className="text-xs text-gray-500 ml-6">Current</span>
                    )}
                  </button>
                )
              })}
            </div>

            <div className="mt-4">
              <label className="text-sm font-medium text-gray-700">Note (optional)</label>
              <textarea
                value={statusNote}
                onChange={(e) => setStatusNote(e.target.value)}
                placeholder="Add a note about this status change..."
                className="mt-1 w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={2}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setShowStatusDialog(false)
              setPendingStatus('')
              setStatusNote('')
            }}>
              Cancel
            </Button>
            <Button
              onClick={() => handleStatusChange(pendingStatus)}
              disabled={!pendingStatus || pendingStatus === filing.status || saving}
            >
              {saving ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Update Status
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Document Status Dialog */}
      <Dialog open={showDocStatusDialog} onOpenChange={setShowDocStatusDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Update Document Status
            </DialogTitle>
            <DialogDescription>
              Verify or reject this document
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-3 py-4">
            {DOC_STATUS_OPTIONS.map((status) => {
              const Icon = status.icon
              const isSelected = selectedDocStatus === status.value
              return (
                <button
                  key={status.value}
                  onClick={() => setSelectedDocStatus(status.value)}
                  className={`w-full p-4 border-2 rounded-lg text-left transition-all flex items-center gap-3 ${
                    isSelected
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className={`p-2 rounded-full ${status.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <span className={`font-medium ${isSelected ? 'text-blue-700' : 'text-gray-700'}`}>
                      {status.label}
                    </span>
                  </div>
                  {isSelected && <CheckCircle className="w-5 h-5 text-blue-500" />}
                </button>
              )
            })}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setShowDocStatusDialog(false)
              setSelectedDocId('')
              setSelectedDocStatus('')
            }}>
              Cancel
            </Button>
            <Button
              onClick={handleDocumentStatusChange}
              disabled={!selectedDocStatus || saving}
            >
              {saving ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Update Document
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
