'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Settings, ToggleLeft as Toggle, LogOut, FileText, Download, Trash2, Users } from 'lucide-react'

interface User {
  id: string
  name: string
  email: string
  role: 'Admin' | 'Proctor' | 'Examinee'
  status: 'Active' | 'Inactive'
}

interface MonitoringControls {
  facialRecognition: boolean
  gazeTracking: boolean
  objectDetection: boolean
  audioMonitoring: boolean
  tabSwitchDetection: boolean
}

export default function AdminDashboard() {
  const [monitoring, setMonitoring] = useState<MonitoringControls>({
    facialRecognition: true,
    gazeTracking: true,
    objectDetection: true,
    audioMonitoring: true,
    tabSwitchDetection: true,
  })

  const [videoRetention, setVideoRetention] = useState('30')
  const [logRetention, setLogRetention] = useState('90')

  const [users] = useState<User[]>([
    { id: '1', name: 'John Smith', email: 'john@example.com', role: 'Proctor', status: 'Active' },
    { id: '2', name: 'Sarah Johnson', email: 'sarah@example.com', role: 'Admin', status: 'Active' },
    { id: '3', name: 'Mike Davis', email: 'mike@example.com', role: 'Examinee', status: 'Inactive' },
    { id: '4', name: 'Emily Chen', email: 'emily@example.com', role: 'Proctor', status: 'Active' },
    { id: '5', name: 'Alex Rodriguez', email: 'alex@example.com', role: 'Examinee', status: 'Active' },
  ])

  const toggleMonitoring = (key: keyof MonitoringControls) => {
    setMonitoring((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'Admin':
        return 'bg-accent/20 text-accent'
      case 'Proctor':
        return 'bg-primary/20 text-primary'
      case 'Examinee':
        return 'bg-status-success/20 text-status-success'
      default:
        return 'bg-muted/20 text-muted-foreground'
    }
  }

  const getStatusColor = (status: string) => {
    return status === 'Active'
      ? 'bg-status-success/20 text-status-success'
      : 'bg-muted/20 text-muted-foreground'
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 backdrop-blur-sm bg-gradient-to-r from-card to-card/95 border-b border-primary/20 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center">
              <Settings className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">System Configuration</h1>
          </div>
          <Button
            variant="outline"
            className="flex items-center gap-2 rounded-lg border-primary/15 hover:border-primary/25 hover:bg-secondary bg-transparent"
            onClick={() => window.location.href = '/'}
          >
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="space-y-8">
          {/* AI Monitoring Controls */}
          <div className="card-premium">
            <div className="p-6 pb-4">
              <h3 className="text-xl font-semibold text-foreground">AI Monitoring Controls</h3>
              <p className="text-sm text-muted-foreground mt-2">Enable or disable AI features for exam monitoring</p>
            </div>
            <div className="p-6 space-y-3">
              {[
                { key: 'facialRecognition', label: 'Facial Recognition', description: 'Monitor student face and attention' },
                { key: 'gazeTracking', label: 'Gaze Tracking', description: 'Track eye movement and focus' },
                { key: 'objectDetection', label: 'Object Detection', description: 'Detect unauthorized objects' },
                { key: 'audioMonitoring', label: 'Audio Monitoring', description: 'Monitor ambient sound levels' },
                { key: 'tabSwitchDetection', label: 'Tab Switch Detection', description: 'Flag when students switch tabs' },
              ].map(({ key, label, description }) => (
                <div key={key} className="flex items-center justify-between p-4 rounded-lg bg-secondary border border-primary/10 hover:border-primary/15 transition-colors">
                  <div>
                    <p className="font-medium text-foreground">{label}</p>
                    <p className="text-sm text-muted-foreground">{description}</p>
                  </div>
                  <button
                    onClick={() => toggleMonitoring(key as keyof MonitoringControls)}
                    className={`relative inline-flex h-8 w-16 items-center rounded-full transition-colors ${
                      monitoring[key as keyof MonitoringControls]
                        ? 'bg-[#0EA5A4]'
                        : 'bg-[#334155]'
                    }`}
                  >
                    <span
                      className={`inline-block h-7 w-7 transform rounded-full bg-white shadow-md transition-transform ${
                        monitoring[key as keyof MonitoringControls] ? 'translate-x-8' : 'translate-x-0.5'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Data & Privacy Settings */}
          <div className="card-premium">
            <div className="p-6 pb-4">
              <h3 className="text-xl font-semibold text-foreground">Data & Privacy Settings</h3>
              <p className="text-sm text-muted-foreground mt-2">Manage data retention and privacy policies</p>
            </div>
            <div className="p-6 pt-0 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-foreground">Video Retention Period</label>
                  <select
                    value={videoRetention}
                    onChange={(e) => setVideoRetention(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-primary/15 bg-secondary text-foreground focus:outline-none focus:border-primary/30 transition-colors"
                  >
                    <option value="7">7 days</option>
                    <option value="30">30 days</option>
                    <option value="60">60 days</option>
                    <option value="90">90 days</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-foreground">Log Retention Period</label>
                  <select
                    value={logRetention}
                    onChange={(e) => setLogRetention(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-primary/15 bg-secondary text-foreground focus:outline-none focus:border-primary/30 transition-colors"
                  >
                    <option value="30">30 days</option>
                    <option value="60">60 days</option>
                    <option value="90">90 days</option>
                    <option value="180">180 days</option>
                  </select>
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full flex items-center justify-center gap-2 border-status-danger/30 text-status-danger hover:bg-status-danger/10 rounded-lg bg-transparent"
                onClick={() => console.log('Clearing old data...')}
              >
                <Trash2 className="w-4 h-4" />
                Clear Old Data
              </Button>
            </div>
          </div>

          {/* User Management */}
          <div className="card-premium">
            <div className="p-6 pb-4">
              <h3 className="text-xl font-semibold text-foreground flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                User Management
              </h3>
              <p className="text-sm text-muted-foreground mt-2">Manage system users and their access levels</p>
            </div>
            <div className="p-6 pt-0 space-y-4">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-primary/10">
                      <th className="text-left py-3 px-4 font-semibold text-foreground">User</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Email</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Role</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className="border-b border-primary/5 hover:bg-secondary transition-colors">
                        <td className="py-4 px-4 font-medium text-foreground">{user.name}</td>
                        <td className="py-4 px-4 text-muted-foreground">{user.email}</td>
                        <td className="py-4 px-4">
                          <span className={`inline-block px-3 py-1 rounded-lg text-xs font-semibold ${getRoleColor(user.role)}`}>
                            {user.role}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <span className={`inline-block px-3 py-1 rounded-lg text-xs font-semibold ${getStatusColor(user.status)}`}>
                            {user.status}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <Button variant="outline" size="sm" className="text-xs rounded-lg border-primary/15 hover:border-primary/25 hover:bg-secondary bg-transparent">
                            Edit
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Reports Section */}
          <div className="card-premium">
            <div className="p-6 pb-4">
              <h3 className="text-xl font-semibold text-foreground flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                Reports
              </h3>
              <p className="text-sm text-muted-foreground mt-2">Access and download exam reports and analytics</p>
            </div>
            <div className="p-6 pt-0 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <Button className="flex items-center justify-center gap-2 h-11 rounded-lg bg-primary hover:bg-primary/90">
                  <FileText className="w-5 h-5" />
                  View Exam Reports
                </Button>
                <Button className="flex items-center justify-center gap-2 h-11 rounded-lg bg-primary hover:bg-primary/90">
                  <Download className="w-5 h-5" />
                  Download Reports
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
