'use client'

import { useState, useEffect } from 'react'
import { 
  Settings, 
  Bell, 
  Shield, 
  Database, 
  Mail, 
  Globe, 
  Save, 
  RefreshCw, 
  Users, 
  FileText,
  MessageSquare,
  IndianRupee
} from 'lucide-react'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  Button,
  Input,
  Checkbox,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui'

interface SettingsState {
  general: {
    platformName: string
    supportEmail: string
    supportPhone: string
    siteUrl: string
  }
  notifications: {
    newUserRegistrations: boolean
    caApplications: boolean
    supportTickets: boolean
    paymentAlerts: boolean
    filingUpdates: boolean
  }
  fees: {
    itr1Fee: string
    itr2Fee: string
    itr3Fee: string
    itr4Fee: string
    caCommission: string
  }
  security: {
    sessionTimeout: string
    maxLoginAttempts: string
    requireEmailVerification: boolean
  }
}

interface PlatformStats {
  totalUsers: number
  totalCAs: number
  totalFilings: number
  activeTickets: number
}

export default function SettingsPage() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [stats, setStats] = useState<PlatformStats | null>(null)
  const [settings, setSettings] = useState<SettingsState>({
    general: {
      platformName: 'eTaxMentor',
      supportEmail: 'support@etaxmentor.com',
      supportPhone: '+91-9876543210',
      siteUrl: 'https://etaxmentor.com',
    },
    notifications: {
      newUserRegistrations: true,
      caApplications: true,
      supportTickets: true,
      paymentAlerts: true,
      filingUpdates: true,
    },
    fees: {
      itr1Fee: '499',
      itr2Fee: '999',
      itr3Fee: '1999',
      itr4Fee: '2999',
      caCommission: '70',
    },
    security: {
      sessionTimeout: '30',
      maxLoginAttempts: '5',
      requireEmailVerification: true,
    },
  })

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem('token')
      const response = await fetch('/api/admin/settings', {
        headers: { Authorization: `Bearer ${token}` },
        credentials: 'include',
      })
      if (response.ok) {
        const data = await response.json()
        setStats(data.stats)
        // Merge fetched settings with defaults
        if (data.settings) {
          setSettings(prev => ({
            ...prev,
            ...data.settings,
          }))
        }
      }
    } catch (error) {
      console.error('Error fetching settings:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async (category: keyof SettingsState) => {
    setSaving(true)
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        credentials: 'include',
        body: JSON.stringify({
          settings: { [category]: settings[category] },
        }),
      })
      if (response.ok) {
        alert('Settings saved successfully!')
      }
    } catch (error) {
      console.error('Error saving settings:', error)
      alert('Failed to save settings')
    } finally {
      setSaving(false)
    }
  }

  const updateSetting = (category: keyof SettingsState, key: string, value: string | boolean) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value,
      },
    }))
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <RefreshCw className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Platform Settings</h1>
          <p className="text-gray-600">Configure your eTaxMentor platform</p>
        </div>
        <Button variant="outline" onClick={fetchSettings} disabled={loading}>
          <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>

      {/* Platform Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Users</p>
              <p className="text-2xl font-bold text-blue-600">{stats?.totalUsers || 0}</p>
            </div>
            <Users className="w-8 h-8 text-blue-200" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">CA Experts</p>
              <p className="text-2xl font-bold text-green-600">{stats?.totalCAs || 0}</p>
            </div>
            <Users className="w-8 h-8 text-green-200" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Filings</p>
              <p className="text-2xl font-bold text-purple-600">{stats?.totalFilings || 0}</p>
            </div>
            <FileText className="w-8 h-8 text-purple-200" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Tickets</p>
              <p className="text-2xl font-bold text-orange-600">{stats?.activeTickets || 0}</p>
            </div>
            <MessageSquare className="w-8 h-8 text-orange-200" />
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="fees">Fees & Pricing</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-blue-600" />
                General Settings
              </CardTitle>
              <CardDescription>Configure basic platform information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Platform Name</label>
                  <Input
                    value={settings.general.platformName}
                    onChange={(e) => updateSetting('general', 'platformName', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Site URL</label>
                  <Input
                    value={settings.general.siteUrl}
                    onChange={(e) => updateSetting('general', 'siteUrl', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Support Email</label>
                  <Input
                    type="email"
                    value={settings.general.supportEmail}
                    onChange={(e) => updateSetting('general', 'supportEmail', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Support Phone</label>
                  <Input
                    value={settings.general.supportPhone}
                    onChange={(e) => updateSetting('general', 'supportPhone', e.target.value)}
                  />
                </div>
              </div>
              <Button onClick={() => handleSave('general')} disabled={saving}>
                {saving ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                Save Changes
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-orange-600" />
                Notification Settings
              </CardTitle>
              <CardDescription>Configure admin notification preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Checkbox
                    id="newUsers"
                    checked={settings.notifications.newUserRegistrations}
                    onCheckedChange={(checked) => updateSetting('notifications', 'newUserRegistrations', !!checked)}
                  />
                  <label htmlFor="newUsers" className="text-gray-700">New user registrations</label>
                </div>
                <div className="flex items-center space-x-3">
                  <Checkbox
                    id="caApps"
                    checked={settings.notifications.caApplications}
                    onCheckedChange={(checked) => updateSetting('notifications', 'caApplications', !!checked)}
                  />
                  <label htmlFor="caApps" className="text-gray-700">CA expert applications</label>
                </div>
                <div className="flex items-center space-x-3">
                  <Checkbox
                    id="tickets"
                    checked={settings.notifications.supportTickets}
                    onCheckedChange={(checked) => updateSetting('notifications', 'supportTickets', !!checked)}
                  />
                  <label htmlFor="tickets" className="text-gray-700">New support tickets</label>
                </div>
                <div className="flex items-center space-x-3">
                  <Checkbox
                    id="payments"
                    checked={settings.notifications.paymentAlerts}
                    onCheckedChange={(checked) => updateSetting('notifications', 'paymentAlerts', !!checked)}
                  />
                  <label htmlFor="payments" className="text-gray-700">Payment alerts</label>
                </div>
                <div className="flex items-center space-x-3">
                  <Checkbox
                    id="filings"
                    checked={settings.notifications.filingUpdates}
                    onCheckedChange={(checked) => updateSetting('notifications', 'filingUpdates', !!checked)}
                  />
                  <label htmlFor="filings" className="text-gray-700">Filing status updates</label>
                </div>
              </div>
              <Button onClick={() => handleSave('notifications')} disabled={saving}>
                {saving ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                Save Preferences
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="fees" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <IndianRupee className="w-5 h-5 text-green-600" />
                Fees & Pricing
              </CardTitle>
              <CardDescription>Configure service fees and CA commission</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-4">ITR Filing Fees</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">ITR-1 Fee (₹)</label>
                    <Input
                      type="number"
                      value={settings.fees.itr1Fee}
                      onChange={(e) => updateSetting('fees', 'itr1Fee', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">ITR-2 Fee (₹)</label>
                    <Input
                      type="number"
                      value={settings.fees.itr2Fee}
                      onChange={(e) => updateSetting('fees', 'itr2Fee', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">ITR-3 Fee (₹)</label>
                    <Input
                      type="number"
                      value={settings.fees.itr3Fee}
                      onChange={(e) => updateSetting('fees', 'itr3Fee', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">ITR-4 Fee (₹)</label>
                    <Input
                      type="number"
                      value={settings.fees.itr4Fee}
                      onChange={(e) => updateSetting('fees', 'itr4Fee', e.target.value)}
                    />
                  </div>
                </div>
              </div>
              <div className="pt-4 border-t">
                <h4 className="font-medium text-gray-900 mb-4">CA Commission</h4>
                <div className="max-w-sm">
                  <label className="block text-sm font-medium text-gray-700 mb-2">CA Commission Rate (%)</label>
                  <Input
                    type="number"
                    value={settings.fees.caCommission}
                    onChange={(e) => updateSetting('fees', 'caCommission', e.target.value)}
                  />
                  <p className="text-sm text-gray-500 mt-1">Percentage of filing fee paid to CA experts</p>
                </div>
              </div>
              <Button onClick={() => handleSave('fees')} disabled={saving}>
                {saving ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                Save Pricing
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-red-600" />
                Security Settings
              </CardTitle>
              <CardDescription>Configure platform security options</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Session Timeout (minutes)</label>
                  <Input
                    type="number"
                    value={settings.security.sessionTimeout}
                    onChange={(e) => updateSetting('security', 'sessionTimeout', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Max Login Attempts</label>
                  <Input
                    type="number"
                    value={settings.security.maxLoginAttempts}
                    onChange={(e) => updateSetting('security', 'maxLoginAttempts', e.target.value)}
                  />
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Checkbox
                  id="emailVerify"
                  checked={settings.security.requireEmailVerification}
                  onCheckedChange={(checked) => updateSetting('security', 'requireEmailVerification', !!checked)}
                />
                <label htmlFor="emailVerify" className="text-gray-700">Require email verification for new users</label>
              </div>
              <div className="pt-4 border-t">
                <h4 className="font-medium text-gray-900 mb-4">Database Management</h4>
                <div className="flex flex-wrap gap-3">
                  <Button variant="outline">
                    <Database className="w-4 h-4 mr-2" />
                    Backup Database
                  </Button>
                  <Button variant="outline">View Activity Logs</Button>
                  <Button variant="outline" className="border-red-300 text-red-600 hover:bg-red-50">
                    Clear Cache
                  </Button>
                </div>
              </div>
              <Button onClick={() => handleSave('security')} disabled={saving}>
                {saving ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                Save Security Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
