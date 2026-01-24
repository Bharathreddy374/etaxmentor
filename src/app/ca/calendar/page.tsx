'use client'

import { useState, useEffect } from 'react'
import { 
  Calendar as CalendarIcon, 
  Clock, 
  User, 
  Video, 
  MapPin, 
  Plus, 
  Phone,
  X,
  Loader2,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  AlertCircle
} from 'lucide-react'
import { Card, CardContent, Button, Input } from '@/components/ui'

interface Appointment {
  id: string
  clientId: string
  clientName: string
  clientEmail: string
  scheduledAt: string
  duration: number
  purpose: string
  meetingType: 'VIDEO' | 'PHONE' | 'OFFICE'
  meetingLink?: string
  notes?: string
  status: 'SCHEDULED' | 'CONFIRMED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED' | 'NO_SHOW'
}

interface Client {
  id: string
  name: string
  email: string
}

export default function CalendarPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(true)
  const [clients, setClients] = useState<Client[]>([])
  const [showNewModal, setShowNewModal] = useState(false)
  const [saving, setSaving] = useState(false)
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list')
  
  const [newAppointment, setNewAppointment] = useState({
    clientId: '',
    date: '',
    time: '',
    duration: 30,
    purpose: '',
    meetingType: 'VIDEO' as const,
    notes: '',
  })

  useEffect(() => {
    fetchAppointments()
    fetchClients()
  }, [])

  const fetchAppointments = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem('token')
      if (!token) return

      const res = await fetch('/api/ca/calendar', {
        headers: { Authorization: `Bearer ${token}` }
      })

      if (res.ok) {
        const data = await res.json()
        setAppointments(data.appointments || [])
      }
    } catch (err) {
      console.error('Error fetching appointments:', err)
    } finally {
      setLoading(false)
    }
  }

  const fetchClients = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) return

      const res = await fetch('/api/ca/clients', {
        headers: { Authorization: `Bearer ${token}` }
      })

      if (res.ok) {
        const data = await res.json()
        setClients(data.clients || [])
      }
    } catch (err) {
      console.error('Error fetching clients:', err)
    }
  }

  const createAppointment = async () => {
    if (!newAppointment.clientId || !newAppointment.date || !newAppointment.time || !newAppointment.purpose) {
      return
    }

    try {
      setSaving(true)
      const token = localStorage.getItem('token')
      if (!token) return

      const scheduledAt = new Date(`${newAppointment.date}T${newAppointment.time}`)

      const res = await fetch('/api/ca/calendar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          clientId: newAppointment.clientId,
          scheduledAt: scheduledAt.toISOString(),
          duration: newAppointment.duration,
          purpose: newAppointment.purpose,
          meetingType: newAppointment.meetingType,
          notes: newAppointment.notes || null,
        }),
      })

      if (res.ok) {
        setShowNewModal(false)
        setNewAppointment({
          clientId: '',
          date: '',
          time: '',
          duration: 30,
          purpose: '',
          meetingType: 'VIDEO',
          notes: '',
        })
        fetchAppointments()
      }
    } catch (err) {
      console.error('Error creating appointment:', err)
    } finally {
      setSaving(false)
    }
  }

  const updateAppointmentStatus = async (id: string, status: string) => {
    try {
      const token = localStorage.getItem('token')
      if (!token) return

      const res = await fetch(`/api/ca/calendar/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      })

      if (res.ok) {
        fetchAppointments()
      }
    } catch (err) {
      console.error('Error updating appointment:', err)
    }
  }

  // Group appointments by date
  const groupedAppointments = appointments.reduce((acc, apt) => {
    const date = new Date(apt.scheduledAt).toLocaleDateString('en-IN', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
    if (!acc[date]) acc[date] = []
    acc[date].push(apt)
    return acc
  }, {} as Record<string, Appointment[]>)

  // Stats
  const today = new Date().toDateString()
  const todayAppointments = appointments.filter(a => 
    new Date(a.scheduledAt).toDateString() === today
  ).length

  const thisWeek = appointments.filter(a => {
    const aptDate = new Date(a.scheduledAt)
    const now = new Date()
    const weekStart = new Date(now.setDate(now.getDate() - now.getDay()))
    const weekEnd = new Date(now.setDate(now.getDate() + 6))
    return aptDate >= weekStart && aptDate <= weekEnd
  }).length

  const confirmedCount = appointments.filter(a => a.status === 'CONFIRMED').length
  const pendingCount = appointments.filter(a => a.status === 'SCHEDULED').length

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-teal-600" />
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Calendar & Appointments</h1>
          <p className="text-gray-600">Manage your schedule and client meetings</p>
        </div>
        <Button onClick={() => setShowNewModal(true)}>
          <Plus className="w-4 h-4 mr-2" />
          New Appointment
        </Button>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Today</p>
            <p className="text-2xl font-bold text-blue-600">{todayAppointments}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">This Week</p>
            <p className="text-2xl font-bold text-teal-600">{thisWeek}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Confirmed</p>
            <p className="text-2xl font-bold text-green-600">{confirmedCount}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Pending</p>
            <p className="text-2xl font-bold text-orange-600">{pendingCount}</p>
          </CardContent>
        </Card>
      </div>

      {/* Appointments List */}
      {Object.keys(groupedAppointments).length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <CalendarIcon className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No appointments scheduled</p>
            <Button className="mt-4" onClick={() => setShowNewModal(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Schedule First Appointment
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {Object.entries(groupedAppointments).map(([date, apts]) => (
            <div key={date}>
              <h2 className="text-lg font-semibold text-gray-900 mb-3">{date}</h2>
              <div className="space-y-3">
                {apts.map((apt) => (
                  <Card key={apt.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center">
                              <User className="w-5 h-5 text-teal-600" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-gray-900">{apt.clientName}</h3>
                              <p className="text-sm text-gray-600">{apt.purpose}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4 ml-13 text-sm text-gray-600">
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              <span>
                                {new Date(apt.scheduledAt).toLocaleTimeString('en-IN', { 
                                  hour: '2-digit', 
                                  minute: '2-digit' 
                                })} ({apt.duration} min)
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              {apt.meetingType === 'VIDEO' ? (
                                <Video className="w-4 h-4" />
                              ) : apt.meetingType === 'PHONE' ? (
                                <Phone className="w-4 h-4" />
                              ) : (
                                <MapPin className="w-4 h-4" />
                              )}
                              <span>{apt.meetingType}</span>
                            </div>
                            <span className={`px-2.5 py-1 text-xs rounded-full ${
                              apt.status === 'CONFIRMED' ? 'bg-green-100 text-green-700' :
                              apt.status === 'COMPLETED' ? 'bg-blue-100 text-blue-700' :
                              apt.status === 'CANCELLED' ? 'bg-red-100 text-red-700' :
                              apt.status === 'IN_PROGRESS' ? 'bg-purple-100 text-purple-700' :
                              'bg-orange-100 text-orange-700'
                            }`}>
                              {apt.status}
                            </span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          {apt.status === 'SCHEDULED' && (
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => updateAppointmentStatus(apt.id, 'CONFIRMED')}
                            >
                              <CheckCircle className="w-4 h-4 mr-1" />
                              Confirm
                            </Button>
                          )}
                          {apt.status === 'CONFIRMED' && (
                            <Button 
                              size="sm"
                              onClick={() => updateAppointmentStatus(apt.id, 'COMPLETED')}
                            >
                              Mark Complete
                            </Button>
                          )}
                          {apt.meetingType === 'VIDEO' && apt.meetingLink && (
                            <Button size="sm">
                              <Video className="w-4 h-4 mr-2" />
                              Join
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* New Appointment Modal */}
      {showNewModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-lg w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b sticky top-0 bg-white">
              <h3 className="text-lg font-semibold text-gray-900">Schedule Appointment</h3>
              <button 
                onClick={() => setShowNewModal(false)}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Client *</label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  value={newAppointment.clientId}
                  onChange={(e) => setNewAppointment({ ...newAppointment, clientId: e.target.value })}
                >
                  <option value="">Select client</option>
                  {clients.map((client) => (
                    <option key={client.id} value={client.id}>{client.name}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date *</label>
                  <Input
                    type="date"
                    value={newAppointment.date}
                    onChange={(e) => setNewAppointment({ ...newAppointment, date: e.target.value })}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Time *</label>
                  <Input
                    type="time"
                    value={newAppointment.time}
                    onChange={(e) => setNewAppointment({ ...newAppointment, time: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Duration (minutes)</label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    value={newAppointment.duration}
                    onChange={(e) => setNewAppointment({ ...newAppointment, duration: parseInt(e.target.value) })}
                  >
                    <option value={15}>15 minutes</option>
                    <option value={30}>30 minutes</option>
                    <option value={45}>45 minutes</option>
                    <option value={60}>1 hour</option>
                    <option value={90}>1.5 hours</option>
                    <option value={120}>2 hours</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Meeting Type</label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    value={newAppointment.meetingType}
                    onChange={(e) => setNewAppointment({ ...newAppointment, meetingType: e.target.value as any })}
                  >
                    <option value="VIDEO">Video Call</option>
                    <option value="PHONE">Phone Call</option>
                    <option value="OFFICE">In-Person</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Purpose *</label>
                <Input
                  value={newAppointment.purpose}
                  onChange={(e) => setNewAppointment({ ...newAppointment, purpose: e.target.value })}
                  placeholder="e.g., ITR Filing Discussion, Tax Planning"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Notes (Optional)</label>
                <textarea
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  rows={3}
                  value={newAppointment.notes}
                  onChange={(e) => setNewAppointment({ ...newAppointment, notes: e.target.value })}
                  placeholder="Any additional notes..."
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 p-4 border-t bg-gray-50 rounded-b-xl">
              <Button variant="outline" onClick={() => setShowNewModal(false)}>
                Cancel
              </Button>
              <Button 
                onClick={createAppointment}
                disabled={!newAppointment.clientId || !newAppointment.date || !newAppointment.time || !newAppointment.purpose || saving}
              >
                {saving ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <CalendarIcon className="w-4 h-4 mr-2" />
                )}
                Schedule
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
