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
  }
}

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
        body: JSON.stringify({ status: newStatus }),
      })
      if (response.ok) {
        await fetchFilingDetails()
      }
    } catch (error) {
      console.error('Error updating status:', error)
    } finally {
      setSaving(false)
    }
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
                  <CardDescription>Documents submitted by the client for this filing</CardDescription>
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
                          className="flex items-center justify-between p-3 border rounded-lg"
                        >
                          <div className="flex items-center space-x-3">
                            <FileText className="w-5 h-5 text-blue-600" />
                            <div>
                              <p className="font-medium">{doc.fileName}</p>
                              <p className="text-sm text-gray-500">{doc.type}</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-3">
                            <Badge variant="default">{doc.status}</Badge>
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
          {/* Assign CA */}
          <Card>
            <CardHeader>
              <CardTitle>Assign CA Expert</CardTitle>
              <CardDescription>
                {filing.assignedCA
                  ? `Currently assigned to ${filing.assignedCA.name}`
                  : 'No CA assigned yet'}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Select value={selectedCA} onValueChange={setSelectedCA}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a CA Expert" />
                </SelectTrigger>
                <SelectContent>
                  {availableCAs.map((ca) => (
                    <SelectItem key={ca.id} value={ca.id}>
                      <div className="flex flex-col">
                        <span>{ca.name}</span>
                        {ca.caProfile && (
                          <span className="text-xs text-gray-500">
                            {ca.caProfile.experience} yrs exp
                          </span>
                        )}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button
                className="w-full"
                onClick={handleAssignCA}
                disabled={!selectedCA || saving || selectedCA === filing.assignedCA?.id}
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
            </CardContent>
          </Card>

          {/* Update Status */}
          <Card>
            <CardHeader>
              <CardTitle>Update Status</CardTitle>
              <CardDescription>Change the filing status</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="PENDING">Pending</SelectItem>
                  <SelectItem value="DOCUMENTS_REQUIRED">Documents Required</SelectItem>
                  <SelectItem value="CA_ASSIGNED">CA Assigned</SelectItem>
                  <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                  <SelectItem value="UNDER_REVIEW">Under Review</SelectItem>
                  <SelectItem value="COMPLETED">Completed</SelectItem>
                  <SelectItem value="FILED">Filed</SelectItem>
                  <SelectItem value="REJECTED">Rejected</SelectItem>
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => handleStatusChange(selectedStatus)}
                disabled={saving || selectedStatus === filing.status}
              >
                {saving ? 'Updating...' : 'Update Status'}
              </Button>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <Mail className="w-4 h-4 mr-2" />
                Email Client
              </Button>
              {filing.assignedCA && (
                <Button variant="outline" className="w-full justify-start">
                  <Mail className="w-4 h-4 mr-2" />
                  Email CA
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
    </div>
  )
}
