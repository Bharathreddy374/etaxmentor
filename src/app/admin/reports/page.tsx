'use client'

import { useState, useEffect } from 'react'
import { 
  BarChart3, 
  Download, 
  TrendingUp, 
  Users, 
  FileText, 
  IndianRupee,
  Loader2,
  RefreshCw,
  Eye,
  Star
} from 'lucide-react'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  Button,
  Badge,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui'

interface OverviewData {
  totalUsers: number
  totalCAs: number
  totalFilings: number
  totalRevenue: number
  pendingFilings: number
  newUsersThisMonth: number
}

interface CAPerformance {
  id: string
  name: string
  status: string
  rating: number
  filingsCompleted: number
  totalEarnings: number
}

const formatCurrency = (amount: number) => {
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(1)}L`
  }
  return `₹${amount.toLocaleString('en-IN')}`
}

export default function ReportsPage() {
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')
  const [overviewData, setOverviewData] = useState<OverviewData | null>(null)
  const [caPerformance, setCaPerformance] = useState<CAPerformance[]>([])

  useEffect(() => {
    fetchReportData(activeTab)
  }, [activeTab])

  const fetchReportData = async (type: string) => {
    setLoading(true)
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`/api/admin/reports?type=${type}`, {
        headers: { Authorization: `Bearer ${token}` },
        credentials: 'include',
      })
      if (response.ok) {
        const data = await response.json()
        if (type === 'overview') {
          setOverviewData(data.report.data)
        } else if (type === 'ca-performance') {
          setCaPerformance(data.report.data.caPerformance || [])
        }
      }
    } catch (error) {
      console.error('Error fetching report:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleExport = (reportType: string) => {
    // TODO: Implement export functionality
    alert(`Exporting ${reportType} report...`)
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-600">Generate and download business reports</p>
        </div>
        <Button onClick={() => handleExport('all')}>
          <Download className="w-4 h-4 mr-2" />
          Export All
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="ca-performance">CA Performance</TabsTrigger>
          <TabsTrigger value="filings">Filings</TabsTrigger>
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          {loading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
            </div>
          ) : overviewData ? (
            <div className="space-y-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Total Users</p>
                        <p className="text-3xl font-bold text-blue-600">{overviewData.totalUsers}</p>
                      </div>
                      <div className="p-3 bg-blue-100 rounded-full">
                        <Users className="w-6 h-6 text-blue-600" />
                      </div>
                    </div>
                    <p className="text-sm text-gray-500 mt-2">
                      +{overviewData.newUsersThisMonth} this month
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">CA Experts</p>
                        <p className="text-3xl font-bold text-green-600">{overviewData.totalCAs}</p>
                      </div>
                      <div className="p-3 bg-green-100 rounded-full">
                        <Users className="w-6 h-6 text-green-600" />
                      </div>
                    </div>
                    <p className="text-sm text-gray-500 mt-2">Verified professionals</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Total Filings</p>
                        <p className="text-3xl font-bold text-purple-600">{overviewData.totalFilings}</p>
                      </div>
                      <div className="p-3 bg-purple-100 rounded-full">
                        <FileText className="w-6 h-6 text-purple-600" />
                      </div>
                    </div>
                    <p className="text-sm text-gray-500 mt-2">
                      {overviewData.pendingFilings} pending
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Total Revenue</p>
                        <p className="text-3xl font-bold text-green-600">
                          {formatCurrency(overviewData.totalRevenue)}
                        </p>
                      </div>
                      <div className="p-3 bg-green-100 rounded-full">
                        <IndianRupee className="w-6 h-6 text-green-600" />
                      </div>
                    </div>
                    <p className="text-sm text-gray-500 mt-2">All-time revenue</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Pending Filings</p>
                        <p className="text-3xl font-bold text-yellow-600">{overviewData.pendingFilings}</p>
                      </div>
                      <div className="p-3 bg-yellow-100 rounded-full">
                        <FileText className="w-6 h-6 text-yellow-600" />
                      </div>
                    </div>
                    <p className="text-sm text-gray-500 mt-2">Awaiting processing</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">New This Month</p>
                        <p className="text-3xl font-bold text-indigo-600">{overviewData.newUsersThisMonth}</p>
                      </div>
                      <div className="p-3 bg-indigo-100 rounded-full">
                        <TrendingUp className="w-6 h-6 text-indigo-600" />
                      </div>
                    </div>
                    <p className="text-sm text-gray-500 mt-2">New user signups</p>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Export */}
              <Card>
                <CardHeader>
                  <CardTitle>Export Reports</CardTitle>
                  <CardDescription>Download detailed reports in CSV format</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Button variant="outline" onClick={() => handleExport('users')}>
                      <Download className="w-4 h-4 mr-2" />
                      Users
                    </Button>
                    <Button variant="outline" onClick={() => handleExport('filings')}>
                      <Download className="w-4 h-4 mr-2" />
                      Filings
                    </Button>
                    <Button variant="outline" onClick={() => handleExport('revenue')}>
                      <Download className="w-4 h-4 mr-2" />
                      Revenue
                    </Button>
                    <Button variant="outline" onClick={() => handleExport('ca-performance')}>
                      <Download className="w-4 h-4 mr-2" />
                      CA Stats
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500">
              Failed to load overview data
            </div>
          )}
        </TabsContent>

        <TabsContent value="ca-performance" className="mt-6">
          {loading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
            </div>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>CA Expert Performance</CardTitle>
                <CardDescription>Performance metrics for all CA experts</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                {caPerformance.length === 0 ? (
                  <div className="p-12 text-center text-gray-500">
                    <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No CA performance data available</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50 border-b">
                        <tr>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">
                            CA Expert
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">
                            Status
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">
                            Rating
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">
                            Filings
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">
                            Earnings
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {caPerformance.map((ca) => (
                          <tr key={ca.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 font-medium text-gray-900">{ca.name}</td>
                            <td className="px-6 py-4">
                              <Badge
                                className={
                                  ca.status === 'VERIFIED'
                                    ? 'bg-green-100 text-green-700'
                                    : 'bg-yellow-100 text-yellow-700'
                                }
                              >
                                {ca.status}
                              </Badge>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center">
                                <Star className="w-4 h-4 text-yellow-500 mr-1" />
                                <span>{ca.rating.toFixed(1)}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-gray-600">{ca.filingsCompleted}</td>
                            <td className="px-6 py-4 font-semibold text-green-600">
                              {formatCurrency(ca.totalEarnings)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="filings" className="mt-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">ITR Filing Report</h3>
                <p className="text-sm text-gray-600 mb-4">ITR filing statistics by assessment year and type</p>
                <Button variant="outline" size="sm" className="w-full" onClick={() => handleExport('itr')}>
                  <Download className="w-4 h-4 mr-2" />
                  Generate Report
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <FileText className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">GST Filing Report</h3>
                <p className="text-sm text-gray-600 mb-4">GST return statistics by period and type</p>
                <Button variant="outline" size="sm" className="w-full" onClick={() => handleExport('gst')}>
                  <Download className="w-4 h-4 mr-2" />
                  Generate Report
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="revenue" className="mt-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <IndianRupee className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Monthly Revenue</h3>
                <p className="text-sm text-gray-600 mb-4">Revenue breakdown by month</p>
                <Button variant="outline" size="sm" className="w-full" onClick={() => handleExport('monthly-revenue')}>
                  <Download className="w-4 h-4 mr-2" />
                  Generate Report
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <BarChart3 className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Service Revenue</h3>
                <p className="text-sm text-gray-600 mb-4">Revenue breakdown by service type</p>
                <Button variant="outline" size="sm" className="w-full" onClick={() => handleExport('service-revenue')}>
                  <Download className="w-4 h-4 mr-2" />
                  Generate Report
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
