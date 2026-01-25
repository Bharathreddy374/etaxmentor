'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { 
  ArrowLeft, User, Mail, Phone, Calendar, Shield, 
  FileText, CreditCard, MessageSquare, Activity,
  CheckCircle, XCircle, AlertCircle, Edit2, Ban,
  Loader2, Save, X, Eye, UserCheck
} from 'lucide-react'
import { Button, Card, CardContent, Input } from '@/components/ui'

interface UserDetails {
  id: string
  name: string
  email: string
  phone: string | null
  role: 'USER' | 'CA_EXPERT' | 'ADMIN'
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED' | 'PENDING_VERIFICATION'
  emailVerified: string | null
  phoneVerified: string | null
  twoFactorEnabled: boolean
  image: string | null
  createdAt: string
  updatedAt: string
  bankDetails: {
    bankName: string
    accountNumber: string
    ifscCode: string
    isVerified: boolean
  } | null
  idDocuments: Array<{
    id: string
    type: string
    documentNumber: string | null
    status: string
    createdAt: string
  }>
  itrFilings: Array<{
    id: string
    itrType: string
    assessmentYear: string
    status: string
    createdAt: string
  }>
  gstFilings: Array<{
    id: string
    returnType: string
    period: string
    status: string
    createdAt: string
  }>
  transactions: Array<{
    id: string
    amount: number
    status: string
    createdAt: string
  }>
  tickets: Array<{
    id: string
    subject: string
    status: string
    createdAt: string
  }>
  logs: Array<{
    id: string
    action: string
    description: string
    createdAt: string
  }>
}

interface UserStats {
  totalFilings: number
  totalTransactions: number
  totalSpent: number
}

export default function AdminUserDetailPage() {
  const params = useParams()
  const router = useRouter()
  const userId = params.id as string

  const [user, setUser] = useState<UserDetails | null>(null)
  const [stats, setStats] = useState<UserStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [activeTab, setActiveTab] = useState<'overview' | 'filings' | 'transactions' | 'activity'>('overview')
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: '' as 'USER' | 'CA_EXPERT' | 'ADMIN',
    status: '' as 'ACTIVE' | 'INACTIVE' | 'SUSPENDED' | 'PENDING_VERIFICATION',
  })

  useEffect(() => {
    fetchUserDetails()
  }, [userId])

  const fetchUserDetails = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem('token')
      const response = await fetch(`/api/admin/users/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
        credentials: 'include',
      })

      if (response.ok) {
        const data = await response.json()
        setUser(data.user)
        setStats(data.stats)
        setFormData({
          name: data.user.name,
          email: data.user.email,
          phone: data.user.phone || '',
          role: data.user.role,
          status: data.user.status,
        })
      }
    } catch (error) {
      console.error('Error fetching user details:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    try {
      setSaving(true)
      const token = localStorage.getItem('token')
      const response = await fetch(`/api/admin/users/${userId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        credentials: 'include',
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        await fetchUserDetails()
        setEditing(false)
      }
    } catch (error) {
      console.error('Error updating user:', error)
    } finally {
      setSaving(false)
    }
  }

  const handleSuspend = async () => {
    if (!confirm('Are you sure you want to suspend this user?')) return
    
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`/api/admin/users/${userId}?action=suspend`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
        credentials: 'include',
      })

      if (response.ok) {
        await fetchUserDetails()
      }
    } catch (error) {
      console.error('Error suspending user:', error)
    }
  }

  const handleActivate = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`/api/admin/users/${userId}?action=activate`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
        credentials: 'include',
      })

      if (response.ok) {
        await fetchUserDetails()
      }
    } catch (error) {
      console.error('Error activating user:', error)
    }
  }

  const getStatusBadge = (status: string) => {
    const styles: Record<string, { bg: string; text: string; icon: React.ReactNode }> = {
      ACTIVE: { bg: 'bg-green-100', text: 'text-green-700', icon: <CheckCircle className="w-4 h-4" /> },
      PENDING_VERIFICATION: { bg: 'bg-yellow-100', text: 'text-yellow-700', icon: <AlertCircle className="w-4 h-4" /> },
      INACTIVE: { bg: 'bg-gray-100', text: 'text-gray-700', icon: <XCircle className="w-4 h-4" /> },
      SUSPENDED: { bg: 'bg-red-100', text: 'text-red-700', icon: <Ban className="w-4 h-4" /> },
    }
    const style = styles[status] || styles.PENDING_VERIFICATION
    return (
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${style.bg} ${style.text}`}>
        {style.icon}
        {status.replace('_', ' ')}
      </span>
    )
  }

  const getRoleBadge = (role: string) => {
    const styles: Record<string, string> = {
      USER: 'bg-blue-100 text-blue-700',
      CA_EXPERT: 'bg-purple-100 text-purple-700',
      ADMIN: 'bg-red-100 text-red-700',
    }
    return (
      <span className={`px-3 py-1 rounded-full text-sm font-medium ${styles[role]}`}>
        {role.replace('_', ' ')}
      </span>
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-red-600" />
      </div>
    )
  }

  if (!user) {
    return (
      <div className="p-6 text-center">
        <p className="text-gray-600">User not found</p>
        <Button onClick={() => router.back()} className="mt-4">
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
          <Button variant="outline" onClick={() => router.back()}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
            <p className="text-gray-600">{user.email}</p>
          </div>
        </div>
        <div className="flex gap-2">
          {!editing ? (
            <>
              <Button variant="outline" onClick={() => setEditing(true)}>
                <Edit2 className="w-4 h-4 mr-2" />
                Edit
              </Button>
              {user.status === 'SUSPENDED' ? (
                <Button onClick={handleActivate} className="bg-green-600 hover:bg-green-700">
                  <UserCheck className="w-4 h-4 mr-2" />
                  Activate
                </Button>
              ) : (
                <Button variant="outline" onClick={handleSuspend} className="text-red-600 border-red-600 hover:bg-red-50">
                  <Ban className="w-4 h-4 mr-2" />
                  Suspend
                </Button>
              )}
            </>
          ) : (
            <>
              <Button variant="outline" onClick={() => setEditing(false)} disabled={saving}>
                <X className="w-4 h-4 mr-2" />
                Cancel
              </Button>
              <Button onClick={handleSave} disabled={saving}>
                {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                Save
              </Button>
            </>
          )}
        </div>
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
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Transactions</p>
                <p className="text-xl font-bold text-gray-900">{stats?.totalTransactions || 0}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Spent</p>
                <p className="text-xl font-bold text-gray-900">₹{((stats?.totalSpent || 0) / 100).toFixed(0)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Member Since</p>
                <p className="text-xl font-bold text-gray-900">
                  {new Date(user.createdAt).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'overview', label: 'Overview', icon: User },
            { id: 'filings', label: 'Filings', icon: FileText },
            { id: 'transactions', label: 'Transactions', icon: CreditCard },
            { id: 'activity', label: 'Activity', icon: Activity },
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
          {/* User Info */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">User Information</h3>
              {editing ? (
                <div className="space-y-4">
                  <Input
                    label="Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                  <Input
                    label="Email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                  <Input
                    label="Phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                    <select
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value as typeof formData.role })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    >
                      <option value="USER">User</option>
                      <option value="CA_EXPERT">CA Expert</option>
                      <option value="ADMIN">Admin</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as typeof formData.status })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    >
                      <option value="ACTIVE">Active</option>
                      <option value="INACTIVE">Inactive</option>
                      <option value="SUSPENDED">Suspended</option>
                      <option value="PENDING_VERIFICATION">Pending Verification</option>
                    </select>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <p className="text-gray-900">{user.email}</p>
                    </div>
                    {user.emailVerified && <CheckCircle className="w-4 h-4 text-green-500" />}
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Phone</p>
                      <p className="text-gray-900">{user.phone || 'Not provided'}</p>
                    </div>
                    {user.phoneVerified && <CheckCircle className="w-4 h-4 text-green-500" />}
                  </div>
                  <div className="flex items-center gap-3">
                    <Shield className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Role</p>
                      {getRoleBadge(user.role)}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Activity className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Status</p>
                      {getStatusBadge(user.status)}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Shield className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">2FA</p>
                      <p className="text-gray-900">{user.twoFactorEnabled ? 'Enabled' : 'Disabled'}</p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Bank Details */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Bank Details</h3>
              {user.bankDetails ? (
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Bank</span>
                    <span className="text-gray-900">{user.bankDetails.bankName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Account</span>
                    <span className="text-gray-900 font-mono">****{user.bankDetails.accountNumber.slice(-4)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">IFSC</span>
                    <span className="text-gray-900">{user.bankDetails.ifscCode}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Verified</span>
                    {user.bankDetails.isVerified ? (
                      <span className="text-green-600 flex items-center gap-1">
                        <CheckCircle className="w-4 h-4" /> Yes
                      </span>
                    ) : (
                      <span className="text-yellow-600 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" /> Pending
                      </span>
                    )}
                  </div>
                </div>
              ) : (
                <p className="text-gray-500 text-center py-4">No bank details added</p>
              )}
            </CardContent>
          </Card>

          {/* ID Documents */}
          <Card className="md:col-span-2">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">ID Documents</h3>
              {user.idDocuments.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Number</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {user.idDocuments.map((doc) => (
                        <tr key={doc.id}>
                          <td className="px-4 py-3">{doc.type.replace('_', ' ')}</td>
                          <td className="px-4 py-3 font-mono">{doc.documentNumber || '-'}</td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-1 rounded-full text-xs ${
                              doc.status === 'VERIFIED' ? 'bg-green-100 text-green-700' :
                              doc.status === 'REJECTED' ? 'bg-red-100 text-red-700' :
                              'bg-yellow-100 text-yellow-700'
                            }`}>
                              {doc.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-gray-600">
                            {new Date(doc.createdAt).toLocaleDateString('en-IN')}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-gray-500 text-center py-4">No ID documents uploaded</p>
              )}
            </CardContent>
          </Card>

          {/* Support Tickets */}
          <Card className="md:col-span-2">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Support Tickets</h3>
              {user.tickets.length > 0 ? (
                <div className="space-y-3">
                  {user.tickets.map((ticket) => (
                    <div key={ticket.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{ticket.subject}</p>
                        <p className="text-sm text-gray-500">
                          {new Date(ticket.createdAt).toLocaleDateString('en-IN')}
                        </p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        ticket.status === 'RESOLVED' || ticket.status === 'CLOSED' ? 'bg-green-100 text-green-700' :
                        ticket.status === 'OPEN' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {ticket.status}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-4">No support tickets</p>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'filings' && (
        <div className="grid md:grid-cols-2 gap-6">
          {/* ITR Filings */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">ITR Filings</h3>
              {user.itrFilings.length > 0 ? (
                <div className="space-y-3">
                  {user.itrFilings.map((filing) => (
                    <div key={filing.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{filing.itrType}</p>
                        <p className="text-sm text-gray-500">AY {filing.assessmentYear}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        filing.status === 'FILED' || filing.status === 'COMPLETED' ? 'bg-green-100 text-green-700' :
                        filing.status === 'DRAFT' ? 'bg-gray-100 text-gray-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {filing.status.replace('_', ' ')}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-4">No ITR filings</p>
              )}
            </CardContent>
          </Card>

          {/* GST Filings */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">GST Filings</h3>
              {user.gstFilings.length > 0 ? (
                <div className="space-y-3">
                  {user.gstFilings.map((filing) => (
                    <div key={filing.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{filing.returnType}</p>
                        <p className="text-sm text-gray-500">{filing.period}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        filing.status === 'FILED' ? 'bg-green-100 text-green-700' :
                        filing.status === 'DRAFT' ? 'bg-gray-100 text-gray-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {filing.status}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-4">No GST filings</p>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'transactions' && (
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Transaction History</h3>
            {user.transactions.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {user.transactions.map((txn) => (
                      <tr key={txn.id}>
                        <td className="px-4 py-3 font-mono text-sm">{txn.id.slice(-8)}</td>
                        <td className="px-4 py-3 font-semibold">₹{(txn.amount / 100).toFixed(2)}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            txn.status === 'SUCCESS' ? 'bg-green-100 text-green-700' :
                            txn.status === 'FAILED' ? 'bg-red-100 text-red-700' :
                            'bg-yellow-100 text-yellow-700'
                          }`}>
                            {txn.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-gray-600">
                          {new Date(txn.createdAt).toLocaleDateString('en-IN')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No transactions found</p>
            )}
          </CardContent>
        </Card>
      )}

      {activeTab === 'activity' && (
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Activity Log</h3>
            {user.logs.length > 0 ? (
              <div className="space-y-4">
                {user.logs.map((log) => (
                  <div key={log.id} className="flex items-start gap-3 p-3 border-l-2 border-gray-200">
                    <Activity className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-900">{log.action.replace(/_/g, ' ')}</p>
                      <p className="text-sm text-gray-600">{log.description}</p>
                      <p className="text-xs text-gray-400 mt-1">
                        {new Date(log.createdAt).toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No activity logs</p>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
