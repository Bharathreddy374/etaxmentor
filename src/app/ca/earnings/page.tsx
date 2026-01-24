'use client'

import { useState, useEffect } from 'react'
import { DollarSign, TrendingUp, Download, Calendar, FileText, Loader2, Filter, RefreshCw } from 'lucide-react'
import { Card, CardContent, Button } from '@/components/ui'

interface Earning {
  id: string
  serviceType: string
  serviceAmount: number
  platformFee: number
  commission: number
  status: string
  description: string | null
  createdAt: string
  paidAt: string | null
  client: {
    id: string
    name: string
    email: string
  } | null
}

interface EarningsStats {
  totalEarnings: number
  totalPlatformFee: number
  totalNetEarnings: number
  pendingEarnings: number
  paidEarnings: number
  monthlyEarnings: number
  monthlyFilingsCompleted: number
}

export default function EarningsPage() {
  const [earnings, setEarnings] = useState<Earning[]>([])
  const [stats, setStats] = useState<EarningsStats>({
    totalEarnings: 0,
    totalPlatformFee: 0,
    totalNetEarnings: 0,
    pendingEarnings: 0,
    paidEarnings: 0,
    monthlyEarnings: 0,
    monthlyFilingsCompleted: 0
  })
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState<string>('')
  const [dateRange, setDateRange] = useState({ startDate: '', endDate: '' })

  useEffect(() => {
    fetchEarnings()
  }, [statusFilter, dateRange])

  const fetchEarnings = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem('token')
      const params = new URLSearchParams()
      if (statusFilter) params.append('status', statusFilter)
      if (dateRange.startDate) params.append('startDate', dateRange.startDate)
      if (dateRange.endDate) params.append('endDate', dateRange.endDate)

      const response = await fetch(`/api/ca/earnings?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` }
      })

      if (response.ok) {
        const data = await response.json()
        setEarnings(data.earnings || [])
        setStats(data.stats || {
          totalEarnings: 0,
          totalPlatformFee: 0,
          totalNetEarnings: 0,
          pendingEarnings: 0,
          paidEarnings: 0,
          monthlyEarnings: 0,
          monthlyFilingsCompleted: 0
        })
      }
    } catch (error) {
      console.error('Error fetching earnings:', error)
    } finally {
      setLoading(false)
    }
  }

  // Calculate this week's earnings
  const thisWeekEarnings = earnings.filter(e => {
    const earningDate = new Date(e.createdAt)
    const today = new Date()
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)
    return earningDate >= weekAgo && e.status === 'PAID'
  }).reduce((sum, e) => sum + e.commission, 0)

  const clearFilters = () => {
    setStatusFilter('')
    setDateRange({ startDate: '', endDate: '' })
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Earnings & Invoices</h1>
          <p className="text-gray-600">Track your income and payment history</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={fetchEarnings} disabled={loading}>
            <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button>
            <Download className="w-4 h-4 mr-2" />
            Download Report
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">Filters:</span>
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="">All Status</option>
              <option value="PAID">Paid</option>
              <option value="PENDING">Pending</option>
            </select>
            <input
              type="date"
              value={dateRange.startDate}
              onChange={(e) => setDateRange({ ...dateRange, startDate: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              placeholder="Start Date"
            />
            <span className="text-gray-500">to</span>
            <input
              type="date"
              value={dateRange.endDate}
              onChange={(e) => setDateRange({ ...dateRange, endDate: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              placeholder="End Date"
            />
            {(statusFilter || dateRange.startDate || dateRange.endDate) && (
              <Button variant="outline" size="sm" onClick={clearFilters}>
                Clear Filters
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-teal-600" />
          <span className="ml-2 text-gray-600">Loading earnings...</span>
        </div>
      ) : (
        <>
          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Net Earnings</p>
                    <p className="text-3xl font-bold text-gray-900">₹{stats.totalNetEarnings.toLocaleString('en-IN')}</p>
                    <p className="text-xs text-green-600 mt-1">After platform fee</p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">This Month</p>
                    <p className="text-3xl font-bold text-teal-600">₹{stats.monthlyEarnings.toLocaleString('en-IN')}</p>
                    <p className="text-xs text-teal-600 mt-1">{stats.monthlyFilingsCompleted} filings completed</p>
                  </div>
                  <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-teal-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">This Week</p>
                    <p className="text-3xl font-bold text-blue-600">₹{thisWeekEarnings.toLocaleString('en-IN')}</p>
                    <p className="text-xs text-gray-600 mt-1">
                      {earnings.filter(e => {
                        const d = new Date(e.createdAt)
                        const week = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
                        return d >= week
                      }).length} transactions
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Pending</p>
                    <p className="text-3xl font-bold text-orange-600">₹{stats.pendingEarnings.toLocaleString('en-IN')}</p>
                    <p className="text-xs text-gray-600 mt-1">
                      {earnings.filter(e => e.status === 'PENDING').length} invoices
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-6 h-6 text-orange-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Summary Card */}
          <Card className="bg-gradient-to-r from-teal-50 to-blue-50">
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Earnings Summary</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <p className="text-sm text-gray-600">Total Service Amount</p>
                  <p className="text-2xl font-bold text-gray-900">₹{stats.totalEarnings.toLocaleString('en-IN')}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Platform Fee</p>
                  <p className="text-2xl font-bold text-red-600">- ₹{stats.totalPlatformFee.toLocaleString('en-IN')}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Your Commission</p>
                  <p className="text-2xl font-bold text-green-600">₹{stats.totalNetEarnings.toLocaleString('en-IN')}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Transactions Table */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Recent Transactions ({earnings.length})
              </h2>
              {earnings.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No transactions found</p>
                  {(statusFilter || dateRange.startDate || dateRange.endDate) && (
                    <p className="text-sm mt-2">Try adjusting your filters</p>
                  )}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Client</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Service</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fee</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Commission</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {earnings.map((earning) => (
                        <tr key={earning.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 font-medium text-gray-900">{earning.id.slice(-8).toUpperCase()}</td>
                          <td className="px-6 py-4">
                            <div>
                              <p className="text-gray-900">{earning.client?.name || 'Unknown'}</p>
                              <p className="text-xs text-gray-500">{earning.client?.email}</p>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-gray-600">{earning.serviceType}</td>
                          <td className="px-6 py-4 font-semibold text-gray-900">₹{earning.serviceAmount.toLocaleString('en-IN')}</td>
                          <td className="px-6 py-4 text-red-600">-₹{earning.platformFee.toLocaleString('en-IN')}</td>
                          <td className="px-6 py-4 font-semibold text-green-600">₹{earning.commission.toLocaleString('en-IN')}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${
                              earning.status === 'PAID' ? 'bg-green-100 text-green-700' :
                              earning.status === 'PENDING' ? 'bg-orange-100 text-orange-700' :
                              'bg-gray-100 text-gray-700'
                            }`}>
                              {earning.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-gray-600">
                            <div>
                              <p>{new Date(earning.createdAt).toLocaleDateString('en-IN')}</p>
                              {earning.paidAt && (
                                <p className="text-xs text-green-600">
                                  Paid: {new Date(earning.paidAt).toLocaleDateString('en-IN')}
                                </p>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}
