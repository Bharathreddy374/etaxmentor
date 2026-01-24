'use client'

import { useState, useEffect } from 'react'
import { 
  Award, 
  Briefcase, 
  Star, 
  Save, 
  Edit, 
  Building,
  MapPin,
  CheckCircle,
  Clock,
  Users,
  FileText,
  Settings,
  X,
  Plus,
  BadgeCheck,
  AlertCircle,
  Loader2
} from 'lucide-react'
import { Card, CardContent, Button, Input } from '@/components/ui'

interface CAProfile {
  id: string
  membershipNumber: string | null
  qualification: string | null
  experience: number
  specializations: string[]
  bio: string | null
  firmName: string | null
  firmAddress: string | null
  rating: number
  totalReviews: number
  totalClients: number
  completedFilings: number
  isAvailable: boolean
  maxActiveClients: number
  commissionRate: number
  isVerified: boolean
  verifiedAt: string | null
  createdAt: string
}

interface UserInfo {
  id: string
  name: string | null
  email: string
  phone: string | null
  image: string | null
}

interface ProfileStats {
  completedFilings: number
  completedITR: number
  activeClients: number
  rating: number
  totalReviews: number
}

const SPECIALIZATION_OPTIONS = [
  'Income Tax',
  'GST',
  'Corporate Tax',
  'Audit',
  'Tax Planning',
  'International Taxation',
  'Transfer Pricing',
  'TDS/TCS',
  'Business Registration',
  'Accounting',
  'Financial Advisory',
  'Startup Compliance',
]

export default function CAProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [profile, setProfile] = useState<CAProfile | null>(null)
  const [user, setUser] = useState<UserInfo | null>(null)
  const [stats, setStats] = useState<ProfileStats | null>(null)
  const [newSpecialization, setNewSpecialization] = useState('')
  
  // Edit form state
  const [editForm, setEditForm] = useState({
    membershipNumber: '',
    qualification: '',
    experience: 0,
    specializations: [] as string[],
    bio: '',
    firmName: '',
    firmAddress: '',
    isAvailable: true,
    maxActiveClients: 50,
  })

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      setLoading(true)
      setError(null)
      
      const token = localStorage.getItem('token')
      if (!token) {
        setError('Please log in to view your profile')
        return
      }

      const res = await fetch('/api/ca/profile', {
        headers: { Authorization: `Bearer ${token}` }
      })

      if (!res.ok) {
        throw new Error('Failed to fetch profile')
      }

      const data = await res.json()
      setProfile(data.profile)
      setUser(data.user || data.profile?.user)
      setStats(data.stats)

      // Initialize edit form with profile data
      if (data.profile) {
        setEditForm({
          membershipNumber: data.profile.membershipNumber || '',
          qualification: data.profile.qualification || '',
          experience: data.profile.experience || 0,
          specializations: data.profile.specializations || [],
          bio: data.profile.bio || '',
          firmName: data.profile.firmName || '',
          firmAddress: data.profile.firmAddress || '',
          isAvailable: data.profile.isAvailable ?? true,
          maxActiveClients: data.profile.maxActiveClients || 50,
        })
      }
    } catch (err) {
      console.error('Error fetching profile:', err)
      setError('Failed to load profile')
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    try {
      setSaving(true)
      setError(null)
      
      const token = localStorage.getItem('token')
      if (!token) {
        setError('Please log in to save changes')
        return
      }

      const method = profile ? 'PUT' : 'POST'
      const res = await fetch('/api/ca/profile', {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(editForm),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Failed to save profile')
      }

      await fetchProfile()
      setIsEditing(false)
    } catch (err) {
      console.error('Error saving profile:', err)
      setError(err instanceof Error ? err.message : 'Failed to save profile')
    } finally {
      setSaving(false)
    }
  }

  const addSpecialization = (spec: string) => {
    if (spec && !editForm.specializations.includes(spec)) {
      setEditForm({
        ...editForm,
        specializations: [...editForm.specializations, spec],
      })
    }
    setNewSpecialization('')
  }

  const removeSpecialization = (spec: string) => {
    setEditForm({
      ...editForm,
      specializations: editForm.specializations.filter(s => s !== spec),
    })
  }

  const startEditing = () => {
    if (profile) {
      setEditForm({
        membershipNumber: profile.membershipNumber || '',
        qualification: profile.qualification || '',
        experience: profile.experience || 0,
        specializations: profile.specializations || [],
        bio: profile.bio || '',
        firmName: profile.firmName || '',
        firmAddress: profile.firmAddress || '',
        isAvailable: profile.isAvailable ?? true,
        maxActiveClients: profile.maxActiveClients || 50,
      })
    }
    setIsEditing(true)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-teal-600" />
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">CA Profile</h1>
          <p className="text-gray-600">Manage your professional profile and settings</p>
        </div>
        {!isEditing ? (
          <Button onClick={startEditing}>
            <Edit className="w-4 h-4 mr-2" />
            Edit Profile
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setIsEditing(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={saving}>
              {saving ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Save className="w-4 h-4 mr-2" />
              )}
              Save Changes
            </Button>
          </div>
        )}
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-red-600" />
          <p className="text-red-700">{error}</p>
        </div>
      )}

      {/* Profile Overview */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-start gap-6">
            <div className="w-24 h-24 bg-gradient-to-br from-teal-500 to-teal-700 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-4xl font-bold text-white">
                {user?.name?.split(' ').map(n => n[0]).join('') || 'CA'}
              </span>
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-2xl font-bold text-gray-900">
                      {user?.name || 'CA Expert'}
                    </h2>
                    {profile?.isVerified && (
                      <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                        <BadgeCheck className="w-3.5 h-3.5" />
                        Verified
                      </span>
                    )}
                  </div>
                  <p className="text-gray-600">{profile?.qualification || 'Chartered Accountant'}</p>
                  {profile?.membershipNumber && (
                    <p className="text-sm text-gray-500">
                      ICAI Membership: {profile.membershipNumber}
                    </p>
                  )}
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                    <span className="text-xl font-bold text-gray-900">
                      {(profile?.rating || 0).toFixed(1)}
                    </span>
                    <span className="text-sm text-gray-500">
                      ({stats?.totalReviews || 0} reviews)
                    </span>
                  </div>
                  <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${
                    profile?.isAvailable 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-gray-100 text-gray-700'
                  }`}>
                    {profile?.isAvailable ? (
                      <><CheckCircle className="w-3.5 h-3.5" /> Available</>
                    ) : (
                      <><Clock className="w-3.5 h-3.5" /> Not Available</>
                    )}
                  </span>
                </div>
              </div>
              <div className="grid md:grid-cols-4 gap-4">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-teal-600" />
                  <span className="text-gray-700">
                    {profile?.experience || 0} years experience
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-teal-600" />
                  <span className="text-gray-700">
                    {stats?.completedFilings || profile?.completedFilings || 0} filings
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-teal-600" />
                  <span className="text-gray-700">
                    {stats?.activeClients || 0} active clients
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-teal-600" />
                  <span className="text-gray-700">
                    {profile?.commissionRate || 70}% commission
                  </span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Verification Status */}
      {!profile?.isVerified && (
        <Card className="border-yellow-200 bg-yellow-50">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <h3 className="font-semibold text-yellow-800 mb-1">Profile Pending Verification</h3>
                <p className="text-yellow-700 text-sm">
                  Your profile is currently being reviewed. Once verified, you'll be able to receive client assignments.
                  Make sure to complete all profile fields including your ICAI membership number for faster verification.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Contact Information */}
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-teal-600" />
              Contact Information
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <p className="text-gray-900">{user?.email || '-'}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <p className="text-gray-900">{user?.phone || '-'}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Professional Details */}
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-teal-600" />
              Professional Details
            </h3>
            {isEditing ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    ICAI Membership Number *
                  </label>
                  <Input
                    value={editForm.membershipNumber}
                    onChange={(e) => setEditForm({ ...editForm, membershipNumber: e.target.value })}
                    placeholder="e.g., FCA-123456 or ACA-789012"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Qualification
                  </label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    value={editForm.qualification}
                    onChange={(e) => setEditForm({ ...editForm, qualification: e.target.value })}
                  >
                    <option value="">Select qualification</option>
                    <option value="Fellow Chartered Accountant (FCA)">Fellow Chartered Accountant (FCA)</option>
                    <option value="Associate Chartered Accountant (ACA)">Associate Chartered Accountant (ACA)</option>
                    <option value="Chartered Accountant (CA)">Chartered Accountant (CA)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Years of Experience
                  </label>
                  <Input
                    type="number"
                    min="0"
                    max="50"
                    value={editForm.experience}
                    onChange={(e) => setEditForm({ ...editForm, experience: parseInt(e.target.value) || 0 })}
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Membership Number</span>
                  <span className="font-medium text-gray-900">
                    {profile?.membershipNumber || 'Not set'}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Qualification</span>
                  <span className="font-medium text-gray-900">
                    {profile?.qualification || 'Not set'}
                  </span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-gray-600">Experience</span>
                  <span className="font-medium text-gray-900">
                    {profile?.experience || 0} years
                  </span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Firm Details */}
      <Card>
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Building className="w-5 h-5 text-teal-600" />
            Firm Details
          </h3>
          {isEditing ? (
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Firm Name
                </label>
                <Input
                  value={editForm.firmName}
                  onChange={(e) => setEditForm({ ...editForm, firmName: e.target.value })}
                  placeholder="e.g., Kumar & Associates"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Firm Address
                </label>
                <Input
                  value={editForm.firmAddress}
                  onChange={(e) => setEditForm({ ...editForm, firmAddress: e.target.value })}
                  placeholder="Complete address"
                />
              </div>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <Building className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500">Firm Name</p>
                  <p className="font-medium text-gray-900">
                    {profile?.firmName || 'Not specified'}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500">Address</p>
                  <p className="font-medium text-gray-900">
                    {profile?.firmAddress || 'Not specified'}
                  </p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Bio */}
      <Card>
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Professional Bio</h3>
          {isEditing ? (
            <textarea
              className="w-full px-4 py-3 border border-gray-300 rounded-lg min-h-32 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              value={editForm.bio}
              onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
              placeholder="Write a brief description about your experience, expertise, and services..."
              rows={4}
            />
          ) : (
            <p className="text-gray-700 leading-relaxed">
              {profile?.bio || 'No bio added yet. Click Edit to add your professional bio.'}
            </p>
          )}
        </CardContent>
      </Card>

      {/* Specializations */}
      <Card>
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Specializations</h3>
          {isEditing ? (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {editForm.specializations.map((spec, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-teal-100 text-teal-700 rounded-full text-sm font-medium"
                  >
                    {spec}
                    <button
                      type="button"
                      onClick={() => removeSpecialization(spec)}
                      className="ml-1 hover:text-teal-900"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <select
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  value={newSpecialization}
                  onChange={(e) => {
                    if (e.target.value) {
                      addSpecialization(e.target.value)
                    }
                  }}
                >
                  <option value="">Select specialization to add</option>
                  {SPECIALIZATION_OPTIONS.filter(
                    opt => !editForm.specializations.includes(opt)
                  ).map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                <Button
                  variant="outline"
                  onClick={() => newSpecialization && addSpecialization(newSpecialization)}
                  disabled={!newSpecialization}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {(profile?.specializations || []).length > 0 ? (
                profile?.specializations.map((spec, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-teal-100 text-teal-700 rounded-full text-sm font-medium"
                  >
                    {spec}
                  </span>
                ))
              ) : (
                <p className="text-gray-500">No specializations added yet.</p>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Availability Settings */}
      <Card>
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Settings className="w-5 h-5 text-teal-600" />
            Availability Settings
          </h3>
          {isEditing ? (
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editForm.isAvailable}
                    onChange={(e) => setEditForm({ ...editForm, isAvailable: e.target.checked })}
                    className="w-5 h-5 rounded border-gray-300 text-teal-600 focus:ring-teal-500"
                  />
                  <span className="text-gray-700">Available to accept new clients</span>
                </label>
                <p className="text-sm text-gray-500 mt-1 ml-8">
                  Uncheck this if you're temporarily unavailable
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Maximum Active Clients
                </label>
                <Input
                  type="number"
                  min="1"
                  max="500"
                  value={editForm.maxActiveClients}
                  onChange={(e) => setEditForm({ ...editForm, maxActiveClients: parseInt(e.target.value) || 50 })}
                />
                <p className="text-sm text-gray-500 mt-1">
                  Maximum clients you can handle at a time
                </p>
              </div>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  profile?.isAvailable ? 'bg-green-100' : 'bg-gray-100'
                }`}>
                  {profile?.isAvailable ? (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  ) : (
                    <Clock className="w-5 h-5 text-gray-600" />
                  )}
                </div>
                <div>
                  <p className="text-sm text-gray-500">Status</p>
                  <p className="font-medium text-gray-900">
                    {profile?.isAvailable ? 'Available' : 'Not Available'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Max Clients</p>
                  <p className="font-medium text-gray-900">{profile?.maxActiveClients || 50}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <Award className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Commission Rate</p>
                  <p className="font-medium text-gray-900">{profile?.commissionRate || 70}%</p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Account Stats */}
      <Card>
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Overview</h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 bg-gradient-to-br from-teal-50 to-white rounded-lg border border-teal-100">
              <FileText className="w-8 h-8 text-teal-600 mb-2" />
              <p className="text-2xl font-bold text-gray-900">
                {stats?.completedFilings || profile?.completedFilings || 0}
              </p>
              <p className="text-sm text-gray-600">Completed Filings</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-blue-50 to-white rounded-lg border border-blue-100">
              <Users className="w-8 h-8 text-blue-600 mb-2" />
              <p className="text-2xl font-bold text-gray-900">
                {stats?.activeClients || 0}
              </p>
              <p className="text-sm text-gray-600">Active Clients</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-yellow-50 to-white rounded-lg border border-yellow-100">
              <Star className="w-8 h-8 text-yellow-600 mb-2" />
              <p className="text-2xl font-bold text-gray-900">
                {(profile?.rating || 0).toFixed(1)}
              </p>
              <p className="text-sm text-gray-600">Average Rating</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-purple-50 to-white rounded-lg border border-purple-100">
              <Award className="w-8 h-8 text-purple-600 mb-2" />
              <p className="text-2xl font-bold text-gray-900">
                {stats?.totalReviews || profile?.totalReviews || 0}
              </p>
              <p className="text-sm text-gray-600">Total Reviews</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Verification Badge Card */}
      {profile?.isVerified && (
        <Card className="border-green-200 bg-gradient-to-r from-green-50 to-emerald-50">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <BadgeCheck className="w-8 h-8 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-green-800 text-lg">Verified CA Expert</h3>
                <p className="text-green-700 text-sm">
                  Your credentials have been verified by eTaxMentor
                  {profile.verifiedAt && (
                    <> on {new Date(profile.verifiedAt).toLocaleDateString('en-IN', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}</>
                  )}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
