'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { 
  User, Mail, Phone, MapPin, Briefcase, Calendar, Edit2, Save, X, Loader2,
  Building2, CreditCard, Upload, FileCheck, Eye, EyeOff, Trash2, AlertCircle,
  CheckCircle2, Clock, XCircle
} from 'lucide-react'
import { Button, Input, Card, CardContent, Badge } from '@/components/ui'
import { useAuth } from '@/contexts'

interface BankDetails {
  id: string
  bankName: string
  accountNumber: string
  ifscCode: string
  accountType: string
  accountHolder: string
  branchName?: string
  upiId?: string
  isVerified: boolean
}

interface IdDocument {
  id: string
  type: string
  documentNumber?: string
  originalName: string
  status: 'PENDING' | 'VERIFIED' | 'REJECTED'
  expiryDate?: string
  rejectionReason?: string
  createdAt: string
}

const idDocumentLabels: Record<string, string> = {
  PAN_CARD: 'PAN Card',
  AADHAAR_CARD: 'Aadhaar Card',
  PASSPORT: 'Passport',
  DRIVING_LICENSE: 'Driving License',
  VOTER_ID: 'Voter ID',
  GST_CERTIFICATE: 'GST Certificate',
  BUSINESS_REGISTRATION: 'Business Registration',
  FORM_16: 'Form 16',
  TAN_CARD: 'TAN Card',
  EMPLOYEE_ID_CARD: 'Employee ID Card',
}

const statusConfig = {
  PENDING: { label: 'Pending', color: 'bg-yellow-100 text-yellow-700', icon: Clock },
  VERIFIED: { label: 'Verified', color: 'bg-green-100 text-green-700', icon: CheckCircle2 },
  REJECTED: { label: 'Rejected', color: 'bg-red-100 text-red-700', icon: XCircle },
}

export default function ProfilePage() {
  const router = useRouter()
  const { user } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [activeTab, setActiveTab] = useState<'personal' | 'bank' | 'documents'>('personal')
  
  // Bank details state
  const [bankDetails, setBankDetails] = useState<BankDetails | null>(null)
  const [bankLoading, setBankLoading] = useState(false)
  const [editingBank, setEditingBank] = useState(false)
  const [showAccountNumber, setShowAccountNumber] = useState(false)
  const [bankFormData, setBankFormData] = useState({
    bankName: '',
    accountNumber: '',
    ifscCode: '',
    accountType: 'SAVINGS',
    accountHolder: '',
    branchName: '',
    upiId: '',
  })
  
  // ID documents state
  const [idDocuments, setIdDocuments] = useState<IdDocument[]>([])
  const [docLoading, setDocLoading] = useState(false)
  const [uploadingDoc, setUploadingDoc] = useState(false)
  const [selectedDocType, setSelectedDocType] = useState('')
  const [docNumber, setDocNumber] = useState('')
  const [docFile, setDocFile] = useState<File | null>(null)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    panNumber: '',
    aadhaarNumber: '',
  })

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        address: '',
        city: '',
        state: '',
        pincode: '',
        panNumber: '',
        aadhaarNumber: '',
      })
      fetchBankDetails()
      fetchIdDocuments()
    }
  }, [user])

  const fetchBankDetails = async () => {
    try {
      setBankLoading(true)
      const response = await fetch('/api/user/bank-details')
      const data = await response.json()
      if (data.bankDetails) {
        setBankDetails(data.bankDetails)
        setBankFormData({
          bankName: data.bankDetails.bankName || '',
          accountNumber: data.bankDetails.accountNumber || '',
          ifscCode: data.bankDetails.ifscCode || '',
          accountType: data.bankDetails.accountType || 'SAVINGS',
          accountHolder: data.bankDetails.accountHolder || '',
          branchName: data.bankDetails.branchName || '',
          upiId: data.bankDetails.upiId || '',
        })
      }
    } catch (err) {
      console.error('Error fetching bank details:', err)
    } finally {
      setBankLoading(false)
    }
  }

  const fetchIdDocuments = async () => {
    try {
      setDocLoading(true)
      const response = await fetch('/api/user/id-documents')
      const data = await response.json()
      if (data.idDocuments) {
        setIdDocuments(data.idDocuments)
      }
    } catch (err) {
      console.error('Error fetching ID documents:', err)
    } finally {
      setDocLoading(false)
    }
  }

  const handleSaveBankDetails = async () => {
    try {
      setBankLoading(true)
      setError('')
      setSuccess('')

      const method = bankDetails ? 'PUT' : 'POST'
      const response = await fetch('/api/user/bank-details', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bankFormData),
      })

      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.error || 'Failed to save bank details')
      }

      setBankDetails(data.bankDetails)
      setEditingBank(false)
      setSuccess('Bank details saved successfully!')
    } catch (err: any) {
      setError(err.message)
    } finally {
      setBankLoading(false)
    }
  }

  const handleDeleteBankDetails = async () => {
    if (!confirm('Are you sure you want to delete your bank details?')) return

    try {
      setBankLoading(true)
      const response = await fetch('/api/user/bank-details', { method: 'DELETE' })
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to delete bank details')
      }

      setBankDetails(null)
      setBankFormData({
        bankName: '',
        accountNumber: '',
        ifscCode: '',
        accountType: 'SAVINGS',
        accountHolder: '',
        branchName: '',
        upiId: '',
      })
      setSuccess('Bank details deleted successfully!')
    } catch (err: any) {
      setError(err.message)
    } finally {
      setBankLoading(false)
    }
  }

  const handleUploadIdDocument = async () => {
    if (!docFile || !selectedDocType) {
      setError('Please select a document type and file')
      return
    }

    try {
      setUploadingDoc(true)
      setError('')

      const formData = new FormData()
      formData.append('file', docFile)
      formData.append('type', selectedDocType)
      if (docNumber) {
        formData.append('documentNumber', docNumber)
      }

      const response = await fetch('/api/user/id-documents', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.error || 'Failed to upload document')
      }

      setIdDocuments([data.idDocument, ...idDocuments])
      setDocFile(null)
      setSelectedDocType('')
      setDocNumber('')
      setSuccess('Document uploaded successfully!')
    } catch (err: any) {
      setError(err.message)
    } finally {
      setUploadingDoc(false)
    }
  }

  const handleDeleteIdDocument = async (docId: string) => {
    if (!confirm('Are you sure you want to delete this document?')) return

    try {
      const response = await fetch(`/api/user/id-documents?id=${docId}`, {
        method: 'DELETE',
      })

      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.error || 'Failed to delete document')
      }

      setIdDocuments(idDocuments.filter(d => d.id !== docId))
      setSuccess('Document deleted successfully!')
    } catch (err: any) {
      setError(err.message)
    }
  }

  const maskAccountNumber = (num: string) => {
    if (num.length <= 4) return num
    return '*'.repeat(num.length - 4) + num.slice(-4)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const response = await fetch('/api/user/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to update profile')
      }

      setSuccess('Profile updated successfully!')
      setIsEditing(false)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    setIsEditing(false)
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        address: '',
        city: '',
        state: '',
        pincode: '',
        panNumber: '',
        aadhaarNumber: '',
      })
    }
    setError('')
    setSuccess('')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Profile</h1>
          <p className="text-gray-600">Manage your personal information, bank details, and documents</p>
        </div>

        {/* Profile Card with Header */}
        <Card className="mb-6">
          <CardContent className="p-8">
            {/* Profile Header */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-gradient-to-br from-[#1E3A8A] to-[#3B82F6] rounded-full flex items-center justify-center text-white text-3xl font-bold">
                  {user?.name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{user?.name}</h2>
                  <p className="text-gray-500">{user?.email}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      user?.emailVerified 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {user?.emailVerified ? '✓ Verified' : 'Unverified'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Messages */}
        {success && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5" />
            {success}
          </div>
        )}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            {error}
          </div>
        )}

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-6">
          <nav className="flex gap-8">
            <button
              onClick={() => setActiveTab('personal')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'personal'
                  ? 'border-purple-600 text-purple-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <User className="w-4 h-4 inline mr-2" />
              Personal Info
            </button>
            <button
              onClick={() => setActiveTab('bank')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'bank'
                  ? 'border-purple-600 text-purple-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <Building2 className="w-4 h-4 inline mr-2" />
              Bank Details
            </button>
            <button
              onClick={() => setActiveTab('documents')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'documents'
                  ? 'border-purple-600 text-purple-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <FileCheck className="w-4 h-4 inline mr-2" />
              ID Documents
            </button>
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === 'personal' && (
          <Card>
            <CardContent className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Personal Information</h3>
                {!isEditing && (
                  <Button onClick={() => setIsEditing(true)} variant="outline" size="sm">
                    <Edit2 className="w-4 h-4 mr-2" />
                    Edit
                  </Button>
                )}
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit}>
                <div className="space-y-6">
                  {/* Personal Information Fields */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input
                      label="Full Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      disabled={!isEditing}
                      required
                    />
                    <Input
                      label="Email Address"
                      type="email"
                      value={formData.email}
                      disabled
                      helperText="Email cannot be changed"
                    />
                    <Input
                      label="Phone Number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      disabled={!isEditing}
                      placeholder="+91 XXXXX XXXXX"
                    />
                    <Input
                      label="Date of Birth"
                      type="date"
                      disabled={!isEditing}
                    />
                  </div>

                  {/* Address */}
                  <div>
                    <h4 className="text-md font-medium text-gray-900 mb-4 flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-purple-600" />
                      Address
                    </h4>
                    <div className="grid gap-4">
                      <Input
                        label="Address Line"
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        disabled={!isEditing}
                        placeholder="House No., Building Name, Street"
                      />
                      <div className="grid md:grid-cols-3 gap-4">
                        <Input
                          label="City"
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          disabled={!isEditing}
                        />
                        <Input
                          label="State"
                          value={formData.state}
                          onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                          disabled={!isEditing}
                        />
                        <Input
                          label="Pincode"
                          value={formData.pincode}
                          onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                          disabled={!isEditing}
                          maxLength={6}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Tax Information */}
                  <div>
                    <h4 className="text-md font-medium text-gray-900 mb-4 flex items-center gap-2">
                      <Briefcase className="w-5 h-5 text-purple-600" />
                      Tax Information
                    </h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <Input
                        label="PAN Number"
                        value={formData.panNumber}
                        onChange={(e) => setFormData({ ...formData, panNumber: e.target.value.toUpperCase() })}
                        disabled={!isEditing}
                        placeholder="ABCDE1234F"
                        maxLength={10}
                      />
                      <Input
                        label="Aadhaar Number"
                        value={formData.aadhaarNumber}
                        onChange={(e) => setFormData({ ...formData, aadhaarNumber: e.target.value })}
                        disabled={!isEditing}
                        placeholder="XXXX XXXX XXXX"
                        maxLength={12}
                      />
                    </div>
                  </div>

                  {/* Account Details */}
                  <div>
                    <h4 className="text-md font-medium text-gray-900 mb-4 flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-purple-600" />
                      Account Details
                    </h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-500 mb-1">Account Created</p>
                        <p className="text-gray-900 font-medium">
                          {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-IN', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          }) : 'N/A'}
                        </p>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-500 mb-1">Account Type</p>
                        <p className="text-gray-900 font-medium capitalize">{user?.role?.toLowerCase() || 'User'}</p>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  {isEditing && (
                    <div className="flex gap-3 pt-4 border-t">
                      <Button type="submit" disabled={loading} className="flex-1">
                        {loading ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Saving...
                          </>
                        ) : (
                          <>
                            <Save className="w-4 h-4 mr-2" />
                            Save Changes
                          </>
                        )}
                      </Button>
                      <Button type="button" variant="outline" onClick={handleCancel} disabled={loading}>
                        <X className="w-4 h-4 mr-2" />
                        Cancel
                      </Button>
                    </div>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Bank Details Tab */}
        {activeTab === 'bank' && (
          <Card>
            <CardContent className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Bank Account Details</h3>
                {bankDetails && !editingBank && (
                  <div className="flex gap-2">
                    <Button onClick={() => setEditingBank(true)} variant="outline" size="sm">
                      <Edit2 className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                    <Button onClick={handleDeleteBankDetails} variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </div>

              {bankLoading ? (
                <div className="text-center py-8">
                  <Loader2 className="w-8 h-8 animate-spin mx-auto text-purple-600" />
                  <p className="text-gray-500 mt-2">Loading bank details...</p>
                </div>
              ) : !bankDetails && !editingBank ? (
                <div className="text-center py-12 bg-gray-50 rounded-lg">
                  <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <h4 className="text-lg font-medium text-gray-900 mb-2">No Bank Details Added</h4>
                  <p className="text-gray-500 mb-4">Add your bank account details for ITR refunds</p>
                  <Button onClick={() => setEditingBank(true)}>
                    <CreditCard className="w-4 h-4 mr-2" />
                    Add Bank Account
                  </Button>
                </div>
              ) : editingBank ? (
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input
                      label="Bank Name"
                      value={bankFormData.bankName}
                      onChange={(e) => setBankFormData({ ...bankFormData, bankName: e.target.value })}
                      required
                      placeholder="e.g., State Bank of India"
                    />
                    <Input
                      label="Account Holder Name"
                      value={bankFormData.accountHolder}
                      onChange={(e) => setBankFormData({ ...bankFormData, accountHolder: e.target.value })}
                      required
                      placeholder="Name as per bank records"
                    />
                    <Input
                      label="Account Number"
                      value={bankFormData.accountNumber}
                      onChange={(e) => setBankFormData({ ...bankFormData, accountNumber: e.target.value.replace(/\D/g, '') })}
                      required
                      placeholder="Enter account number"
                    />
                    <Input
                      label="IFSC Code"
                      value={bankFormData.ifscCode}
                      onChange={(e) => setBankFormData({ ...bankFormData, ifscCode: e.target.value.toUpperCase() })}
                      required
                      placeholder="e.g., SBIN0001234"
                      maxLength={11}
                    />
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Account Type</label>
                      <select
                        value={bankFormData.accountType}
                        onChange={(e) => setBankFormData({ ...bankFormData, accountType: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-purple-500 focus:border-purple-500"
                      >
                        <option value="SAVINGS">Savings Account</option>
                        <option value="CURRENT">Current Account</option>
                      </select>
                    </div>
                    <Input
                      label="Branch Name (Optional)"
                      value={bankFormData.branchName}
                      onChange={(e) => setBankFormData({ ...bankFormData, branchName: e.target.value })}
                      placeholder="e.g., MG Road Branch"
                    />
                    <Input
                      label="UPI ID (Optional)"
                      value={bankFormData.upiId}
                      onChange={(e) => setBankFormData({ ...bankFormData, upiId: e.target.value })}
                      placeholder="e.g., name@upi"
                    />
                  </div>
                  <div className="flex gap-3 pt-4 border-t">
                    <Button onClick={handleSaveBankDetails} disabled={bankLoading} className="flex-1">
                      {bankLoading ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        <>
                          <Save className="w-4 h-4 mr-2" />
                          Save Bank Details
                        </>
                      )}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setEditingBank(false)
                        if (bankDetails) {
                          setBankFormData({
                            bankName: bankDetails.bankName,
                            accountNumber: bankDetails.accountNumber,
                            ifscCode: bankDetails.ifscCode,
                            accountType: bankDetails.accountType,
                            accountHolder: bankDetails.accountHolder,
                            branchName: bankDetails.branchName || '',
                            upiId: bankDetails.upiId || '',
                          })
                        }
                      }}
                    >
                      <X className="w-4 h-4 mr-2" />
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : bankDetails ? (
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-500 mb-1">Bank Name</p>
                      <p className="text-gray-900 font-medium">{bankDetails.bankName}</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-500 mb-1">Account Holder</p>
                      <p className="text-gray-900 font-medium">{bankDetails.accountHolder}</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-500 mb-1">Account Number</p>
                      <div className="flex items-center gap-2">
                        <p className="text-gray-900 font-medium font-mono">
                          {showAccountNumber ? bankDetails.accountNumber : maskAccountNumber(bankDetails.accountNumber)}
                        </p>
                        <button
                          onClick={() => setShowAccountNumber(!showAccountNumber)}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          {showAccountNumber ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-500 mb-1">IFSC Code</p>
                      <p className="text-gray-900 font-medium font-mono">{bankDetails.ifscCode}</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-500 mb-1">Account Type</p>
                      <p className="text-gray-900 font-medium">{bankDetails.accountType === 'SAVINGS' ? 'Savings Account' : 'Current Account'}</p>
                    </div>
                    {bankDetails.branchName && (
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-500 mb-1">Branch</p>
                        <p className="text-gray-900 font-medium">{bankDetails.branchName}</p>
                      </div>
                    )}
                    {bankDetails.upiId && (
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-500 mb-1">UPI ID</p>
                        <p className="text-gray-900 font-medium">{bankDetails.upiId}</p>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-yellow-50 border border-yellow-200">
                    <AlertCircle className="w-5 h-5 text-yellow-600" />
                    <p className="text-sm text-yellow-700">
                      {bankDetails.isVerified 
                        ? 'Your bank account is verified for receiving ITR refunds.'
                        : 'Bank account verification is pending. This may take 1-2 business days.'}
                    </p>
                  </div>
                </div>
              ) : null}
            </CardContent>
          </Card>
        )}

        {/* ID Documents Tab */}
        {activeTab === 'documents' && (
          <div className="space-y-6">
            {/* Upload New Document */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Upload ID Document</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Document Type</label>
                    <select
                      value={selectedDocType}
                      onChange={(e) => setSelectedDocType(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-purple-500 focus:border-purple-500"
                    >
                      <option value="">Select document type</option>
                      {Object.entries(idDocumentLabels).map(([key, label]) => (
                        <option key={key} value={key} disabled={idDocuments.some(d => d.type === key)}>
                          {label} {idDocuments.some(d => d.type === key) ? '(Already uploaded)' : ''}
                        </option>
                      ))}
                    </select>
                  </div>
                  <Input
                    label="Document Number (Optional)"
                    value={docNumber}
                    onChange={(e) => setDocNumber(e.target.value)}
                    placeholder="e.g., ABCDE1234F"
                  />
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Upload File</label>
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      onChange={(e) => setDocFile(e.target.files?.[0] || null)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-purple-500 focus:border-purple-500 text-sm"
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <Button onClick={handleUploadIdDocument} disabled={uploadingDoc || !selectedDocType || !docFile}>
                    {uploadingDoc ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Uploading...
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Document
                      </>
                    )}
                  </Button>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Accepted formats: JPEG, PNG, WebP, PDF. Max size: 5MB
                </p>
              </CardContent>
            </Card>

            {/* Uploaded Documents List */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Documents</h3>
                {docLoading ? (
                  <div className="text-center py-8">
                    <Loader2 className="w-8 h-8 animate-spin mx-auto text-purple-600" />
                    <p className="text-gray-500 mt-2">Loading documents...</p>
                  </div>
                ) : idDocuments.length === 0 ? (
                  <div className="text-center py-12 bg-gray-50 rounded-lg">
                    <FileCheck className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <h4 className="text-lg font-medium text-gray-900 mb-2">No Documents Uploaded</h4>
                    <p className="text-gray-500">Upload your ID documents for verification</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {idDocuments.map((doc) => {
                      const statusInfo = statusConfig[doc.status]
                      const StatusIcon = statusInfo.icon
                      return (
                        <div key={doc.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                              <FileCheck className="w-5 h-5 text-purple-600" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{idDocumentLabels[doc.type] || doc.type}</p>
                              <p className="text-sm text-gray-500">
                                {doc.documentNumber && `${doc.documentNumber} • `}
                                Uploaded {new Date(doc.createdAt).toLocaleDateString('en-IN')}
                              </p>
                              {doc.rejectionReason && (
                                <p className="text-sm text-red-600 mt-1">Reason: {doc.rejectionReason}</p>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <Badge className={statusInfo.color}>
                              <StatusIcon className="w-3 h-3 mr-1" />
                              {statusInfo.label}
                            </Badge>
                            {doc.status !== 'VERIFIED' && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleDeleteIdDocument(doc.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
