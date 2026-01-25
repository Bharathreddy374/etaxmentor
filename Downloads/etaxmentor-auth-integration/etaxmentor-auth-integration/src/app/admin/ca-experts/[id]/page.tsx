'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import {
  ArrowLeft, User, Mail, Phone, Calendar, Shield,
  FileText, Star, CheckCircle, XCircle, AlertCircle,
  Edit2, Ban, Loader2, Award, DollarSign, Users,
  Clock, MessageSquare, Building2, MapPin
} from 'lucide-react'
import { Button, Card, CardContent } from '@/components/ui'

interface CAProfile {
  id: string
  licenseNumber: string | null
  firmName: string | null
  firmAddress: string | null
  specializations: string[]
  experience: number | null
  bio: string | null
  verificationStatus: string
  verifiedAt: string | null
  rejectionReason: string | null
  isAvailable: boolean
}

interface CAExpert {
  id: string
  name: string
  email: string
  phone: string | null
  status: string
  emailVerified: string | null
  createdAt: string
  profile: CAProfile | null
}

interface Filing {
  id: string
  filingType: 'ITR' | 'GST'
  displayType: string
  displayPeriod: string
  status: string
  createdAt: string
  user: { name: string; email: string }
}

interface Earning {
  id: string
  serviceType: string
  serviceAmount: number
  commission: number
  status: string
  createdAt: string
}

interface Appointment {
  id: string
  purpose: string
  scheduledAt: string
  status: string
  client: { name: string; email: string }
}

interface Review {
  id: string
  rating: number
  comment: string | null
  createdAt: string
  user: { name: string }
}

interface Stats {
  totalFilings: number
  completedFilings: number
  totalClients: number
  totalEarnings: number
  avgRating: number
  reviewCount: number
}

export default function AdminCAExpertDetailPage() {
  const params = useParams()
  const router = useRouter()
  const caId = params.id as string

  const [caExpert, setCaExpert] = useState<CAExpert | null>(null)
  const [filings, setFilings] = useState<Filing[]>([])
  const [earnings, setEarnings] = useState<Earning[]>([])
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [reviews, setReviews] = useState<Review[]>([])
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(false)
  const [activeTab, setActiveTab] = useState<'overview' | 'filings' | 'earnings' | 'reviews'>('overview')
  const [rejectionReason, setRejectionReason] = useState('')
  const [showRejectModal, setShowRejectModal] = useState(false)

  useEffect(() => {
    fetchCADetails()
  }, [caId])

  const fetchCADetails = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem('token')
      const response = await fetch(`/api/admin/ca-experts/${caId}`, {
        headers: { Authorization: `Bearer ${token}` },
        credentials: 'include',
      })

      if (response.ok) {
        const data = await response.json()
        setCaExpert(data.caExpert)
        setFilings(data.assignedFilings || [])
        setEarnings(data.earnings || [])
        setAppointments(data.appointments || [])
        setReviews(data.reviews || [])
        setStats(data.stats)
      }
    } catch (error) {
      console.error('Error fetching CA details:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleApprove = async () => {
    if (!confirm('Are you sure you want to approve this CA Expert?')) return

    try {
      setActionLoading(true)
      const token = localStorage.getItem('token')
      const response = await fetch(`/api/admin/ca-experts/${caId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        credentials: 'include',
        body: JSON.stringify({ action: 'approve' }),
      })

      if (response.ok) {
        await fetchCADetails()
        alert('CA Expert approved successfully!')
      }
    } catch (error) {
      console.error('Error approving CA:', error)
    } finally {
      setActionLoading(false)
    }
  }

  const handleReject = async () => {
    try {
      setActionLoading(true)
      const token = localStorage.getItem('token')
      const response = await fetch(`/api/admin/ca-experts/${caId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        credentials: 'include',
        body: JSON.stringify({ action: 'reject', rejectionReason }),
      })

      if (response.ok) {
        setShowRejectModal(false)
        await fetchCADetails()
        alert('CA Expert application rejected')
      }
    } catch (error) {
      console.error('Error rejecting CA:', error)
    } finally {
      setActionLoading(false)
    }
  }

  const getVerificationBadge = (status: string) => {
    const styles: Record<string, { bg: string; text: string; icon: React.ReactNode }> = {
      VERIFIED: { bg: 'bg-green-100', text: 'text-green-700', icon: <CheckCircle className="w-4 h-4" /> },
      PENDING: { bg: 'bg-yellow-100', text: 'text-yellow-700', icon: <Clock className="w-4 h-4" /> },
      REJECTED: { bg: 'bg-red-100', text: 'text-red-700', icon: <XCircle className="w-4 h-4" /> },
    }
    const style = styles[status] || styles.PENDING
    return (
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${style.bg} ${style.text}`}>
        {style.icon}
        {status}
      </span>
    )
  }

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
          />
        ))}
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-red-600" />
      </div>
    )
  }

  if (!caExpert) {
    return (
      <div className="p-6 text-center">
        <p className="text-gray-600">CA Expert not found</p>
        <Button onClick={() => router.back()} className="mt-4">Go Back</Button>
      </div>
    )
  }

  const isPending = caExpert.profile?.verificationStatus === 'PENDING'

  return (
    <div className="p-6 space-y-6">
      {/* Reject Modal */}
      {showRejectModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Reject CA Application</h3>
            <textarea
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="Enter reason for rejection..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg resize-none h-32"
            />
            <div className="flex gap-3 mt-4">
              <Button variant="outline" onClick={() => setShowRejectModal(false)} className="flex-1">
                Cancel
              </Button>
              <Button
                onClick={handleReject}
                disabled={actionLoading}
                className="flex-1 bg-red-600 hover:bg-red-700"
              >
                {actionLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Reject'}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={() => router.back()}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-gray-900">{caExpert.name}</h1>
              {getVerificationBadge(caExpert.profile?.verificationStatus || 'PENDING')}
            </div>
            <p className="text-gray-600">{caExpert.email}</p>
          </div>
        </div>
        {isPending && (
          <div className="flex gap-2">
            <Button
              onClick={handleApprove}
              disabled={actionLoading}
              className="bg-green-600 hover:bg-green-700"
            >
              {actionLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <CheckCircle className="w-4 h-4 mr-2" />}
              Approve
            </Button>
            <Button
              variant="outline"
              onClick={() => setShowRejectModal(true)}
              disabled={actionLoading}
              className="text-red-600 border-red-600 hover:bg-red-50"
            >
              <XCircle className="w-4 h-4 mr-2" />
              Reject
            </Button>
          </div>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Filings</p>
                <p className="text-xl font-bold text-gray-900">{stats?.totalFilings || 0}</p>
                <p className="text-xs text-green-600">{stats?.completedFilings || 0} completed</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Clients</p>
                <p className="text-xl font-bold text-gray-900">{stats?.totalClients || 0}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Earnings</p>
                <p className="text-xl font-bold text-gray-900">₹{(stats?.totalEarnings || 0).toLocaleString('en-IN')}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Star className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Rating</p>
                <div className="flex items-center gap-2">
                  <p className="text-xl font-bold text-gray-900">{(stats?.avgRating || 0).toFixed(1)}</p>
                  {renderStars(Math.round(stats?.avgRating || 0))}
                </div>
                <p className="text-xs text-gray-500">{stats?.reviewCount || 0} reviews</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'overview', label: 'Profile', icon: User },
            { id: 'filings', label: 'Filings', icon: FileText },
            { id: 'earnings', label: 'Earnings', icon: DollarSign },
            { id: 'reviews', label: 'Reviews', icon: Star },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-red-600 text-red-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid md:grid-cols-2 gap-6">
          {/* Basic Info */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="text-gray-900">{caExpert.email}</p>
                  </div>
                  {caExpert.emailVerified && <CheckCircle className="w-4 h-4 text-green-500" />}
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">Phone</p>
                    <p className="text-gray-900">{caExpert.phone || 'Not provided'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">Joined</p>
                    <p className="text-gray-900">{new Date(caExpert.createdAt).toLocaleDateString('en-IN')}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">Status</p>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      caExpert.status === 'ACTIVE' ? 'bg-green-100 text-green-700' :
                      caExpert.status === 'SUSPENDED' ? 'bg-red-100 text-red-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {caExpert.status}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Professional Info */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Professional Details</h3>
              {caExpert.profile ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Award className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">License Number</p>
                      <p className="text-gray-900 font-mono">{caExpert.profile.licenseNumber || 'Not provided'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Building2 className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Firm Name</p>
                      <p className="text-gray-900">{caExpert.profile.firmName || 'Individual Practice'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Address</p>
                      <p className="text-gray-900">{caExpert.profile.firmAddress || 'Not provided'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Experience</p>
                      <p className="text-gray-900">{caExpert.profile.experience || 0} years</p>
                    </div>
                  </div>
                  {caExpert.profile.specializations?.length > 0 && (
                    <div>
                      <p className="text-sm text-gray-500 mb-2">Specializations</p>
                      <div className="flex flex-wrap gap-2">
                        {caExpert.profile.specializations.map((spec, i) => (
                          <span key={i} className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs">
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  {caExpert.profile.bio && (
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Bio</p>
                      <p className="text-gray-700 text-sm">{caExpert.profile.bio}</p>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-4">No profile information available</p>
              )}
            </CardContent>
          </Card>

          {/* Verification Info */}
          {caExpert.profile?.verificationStatus === 'REJECTED' && (
            <Card className="md:col-span-2 border-red-200 bg-red-50">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <XCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold text-red-800">Application Rejected</h3>
                    <p className="text-red-700 mt-1">
                      {caExpert.profile.rejectionReason || 'No reason provided'}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Recent Appointments */}
          <Card className="md:col-span-2">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Appointments</h3>
              {appointments.length > 0 ? (
                <div className="space-y-3">
                  {appointments.map((apt) => (
                    <div key={apt.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{apt.purpose}</p>
                        <p className="text-sm text-gray-500">
                          {apt.client.name} • {new Date(apt.scheduledAt).toLocaleString('en-IN')}
                        </p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        apt.status === 'COMPLETED' ? 'bg-green-100 text-green-700' :
                        apt.status === 'CANCELLED' ? 'bg-red-100 text-red-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {apt.status}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-4">No appointments yet</p>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'filings' && (
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Assigned Filings ({filings.length})</h3>
            {filings.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Client</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">AY</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filings.map((filing) => (
                      <tr key={filing.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3">
                          <div>
                            <p className="font-medium text-gray-900">{filing.user.name}</p>
                            <p className="text-sm text-gray-500">{filing.user.email}</p>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-0.5 rounded text-xs mr-1 ${filing.filingType === 'GST' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                            {filing.filingType}
                          </span>
                          {filing.displayType}
                        </td>
                        <td className="px-4 py-3">{filing.displayPeriod}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            filing.status === 'FILED' || filing.status === 'COMPLETED' ? 'bg-green-100 text-green-700' :
                            filing.status === 'DRAFT' ? 'bg-gray-100 text-gray-700' :
                            'bg-yellow-100 text-yellow-700'
                          }`}>
                            {filing.status.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-gray-600">
                          {new Date(filing.createdAt).toLocaleDateString('en-IN')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No filings assigned yet</p>
            )}
          </CardContent>
        </Card>
      )}

      {activeTab === 'earnings' && (
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Earnings History</h3>
            {earnings.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Service</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Commission</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {earnings.map((earning) => (
                      <tr key={earning.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3">{earning.serviceType}</td>
                        <td className="px-4 py-3">₹{earning.serviceAmount.toLocaleString('en-IN')}</td>
                        <td className="px-4 py-3 font-semibold text-green-600">
                          ₹{earning.commission.toLocaleString('en-IN')}
                        </td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            earning.status === 'PAID' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {earning.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-gray-600">
                          {new Date(earning.createdAt).toLocaleDateString('en-IN')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No earnings yet</p>
            )}
          </CardContent>
        </Card>
      )}

      {activeTab === 'reviews' && (
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Client Reviews ({reviews.length})</h3>
            {reviews.length > 0 ? (
              <div className="space-y-4">
                {reviews.map((review) => (
                  <div key={review.id} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                          <span className="text-purple-700 font-semibold">
                            {review.user.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{review.user.name}</p>
                          <p className="text-sm text-gray-500">
                            {new Date(review.createdAt).toLocaleDateString('en-IN')}
                          </p>
                        </div>
                      </div>
                      {renderStars(review.rating)}
                    </div>
                    {review.comment && (
                      <p className="text-gray-700 mt-2">{review.comment}</p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No reviews yet</p>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
