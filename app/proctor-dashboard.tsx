'use client'

import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { AlertCircle, Eye, Filter, Grid, List, Search } from 'lucide-react'
import { Input } from '@/components/ui/input'

interface Student {
  id: string
  name: string
  examName: string
  riskScore: number
  status: 'active' | 'inactive'
  alerts: number
  timeRemaining: string
}

const mockStudents: Student[] = [
  { id: '1', name: 'Alex Johnson', examName: 'Mathematics Final', riskScore: 12, status: 'active', alerts: 0, timeRemaining: '45:30' },
  { id: '2', name: 'Emma Smith', examName: 'Physics Midterm', riskScore: 45, status: 'active', alerts: 2, timeRemaining: '32:15' },
  { id: '3', name: 'Michael Chen', examName: 'Chemistry Quiz', riskScore: 78, status: 'active', alerts: 5, timeRemaining: '28:45' },
  { id: '4', name: 'Sarah Davis', examName: 'Biology Final', riskScore: 92, status: 'active', alerts: 8, timeRemaining: '15:20' },
  { id: '5', name: 'James Wilson', examName: 'History Essay', riskScore: 23, status: 'active', alerts: 1, timeRemaining: '52:10' },
  { id: '6', name: 'Lisa Anderson', examName: 'English Literature', riskScore: 67, status: 'active', alerts: 4, timeRemaining: '38:50' },
  { id: '7', name: 'David Brown', examName: 'Computer Science', riskScore: 15, status: 'active', alerts: 0, timeRemaining: '48:30' },
  { id: '8', name: 'Jessica Martinez', examName: 'Economics Final', riskScore: 88, status: 'active', alerts: 7, timeRemaining: '22:45' },
]

type RiskFilter = 'all' | 'high' | 'critical'

export default function ProcterDashboard() {
  const [filterOpen, setFilterOpen] = useState(false)
  const [riskFilter, setRiskFilter] = useState<RiskFilter>('all')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredStudents = mockStudents.filter((student) => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesRisk =
      riskFilter === 'all' ||
      (riskFilter === 'high' && student.riskScore >= 60 && student.riskScore < 85) ||
      (riskFilter === 'critical' && student.riskScore >= 85)
    return matchesSearch && matchesRisk
  })

  const getRiskColor = (score: number) => {
    if (score < 30) return { bg: 'bg-green-100', text: 'text-green-800', badge: 'bg-green-50' }
    if (score < 60) return { bg: 'bg-yellow-100', text: 'text-yellow-800', badge: 'bg-yellow-50' }
    if (score < 85) return { bg: 'bg-orange-100', text: 'text-orange-800', badge: 'bg-orange-50' }
    return { bg: 'bg-red-100', text: 'text-red-800', badge: 'bg-red-50' }
  }

  const getRiskLabel = (score: number) => {
    if (score < 30) return 'Low'
    if (score < 60) return 'Medium'
    if (score < 85) return 'High'
    return 'Critical'
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Proctor Dashboard</h1>
            <p className="text-muted-foreground">Monitoring {mockStudents.length} active exams</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90">
            <AlertCircle className="w-4 h-4 mr-2" />
            View Alerts ({mockStudents.reduce((sum, s) => sum + s.alerts, 0)})
          </Button>
        </div>

        {/* Controls */}
        <div className="flex gap-3 items-center flex-wrap">
          <div className="flex-1 min-w-64 relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search students..."
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="relative">
            <Button
              variant="outline"
              onClick={() => setFilterOpen(!filterOpen)}
              className="gap-2"
            >
              <Filter className="w-4 h-4" />
              Risk Level
            </Button>
            {filterOpen && (
              <div className="absolute right-0 mt-2 bg-white border border-slate-200 rounded-lg shadow-lg z-10">
                <button
                  onClick={() => {
                    setRiskFilter('all')
                    setFilterOpen(false)
                  }}
                  className={`block w-full text-left px-4 py-2 hover:bg-slate-100 ${riskFilter === 'all' ? 'bg-slate-50 font-semibold' : ''}`}
                >
                  All Students
                </button>
                <button
                  onClick={() => {
                    setRiskFilter('high')
                    setFilterOpen(false)
                  }}
                  className={`block w-full text-left px-4 py-2 hover:bg-slate-100 ${riskFilter === 'high' ? 'bg-slate-50 font-semibold' : ''}`}
                >
                  High Risk
                </button>
                <button
                  onClick={() => {
                    setRiskFilter('critical')
                    setFilterOpen(false)
                  }}
                  className={`block w-full text-left px-4 py-2 hover:bg-slate-100 ${riskFilter === 'critical' ? 'bg-slate-50 font-semibold' : ''}`}
                >
                  Critical
                </button>
              </div>
            )}
          </div>

          <div className="flex gap-2 border border-slate-200 rounded-lg p-1">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('grid')}
              className="px-3"
            >
              <Grid className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('list')}
              className="px-3"
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Students Grid */}
        {viewMode === 'grid' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredStudents.map((student) => {
              const colors = getRiskColor(student.riskScore)
              return (
                <Card
                  key={student.id}
                  className="hover:shadow-lg transition-shadow cursor-pointer border-slate-200"
                >
                  <CardHeader className="pb-3">
                    <div className={`${colors.bg} rounded-lg aspect-video mb-3 flex items-center justify-center border-2 border-slate-700`}>
                      <p className="text-slate-400 text-xs">Video Feed</p>
                    </div>
                    <CardTitle className="text-base">{student.name}</CardTitle>
                    <p className="text-xs text-muted-foreground">{student.examName}</p>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">Risk Score</span>
                      <Badge className={`${colors.badge} ${colors.text}`}>
                        {student.riskScore} - {getRiskLabel(student.riskScore)}
                      </Badge>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          student.riskScore < 30
                            ? 'bg-green-500'
                            : student.riskScore < 60
                              ? 'bg-yellow-500'
                              : student.riskScore < 85
                                ? 'bg-orange-500'
                                : 'bg-red-500'
                        }`}
                        style={{ width: `${student.riskScore}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Time: {student.timeRemaining}</span>
                      <span className="text-red-600 font-semibold">{student.alerts} alerts</span>
                    </div>
                    <Button className="w-full bg-primary hover:bg-primary/90 h-8 text-xs" size="sm">
                      <Eye className="w-3 h-3 mr-1" />
                      Monitor
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}

        {/* Students List */}
        {viewMode === 'list' && (
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      <th className="text-left px-6 py-3 font-semibold text-foreground">Student</th>
                      <th className="text-left px-6 py-3 font-semibold text-foreground">Exam</th>
                      <th className="text-left px-6 py-3 font-semibold text-foreground">Risk Score</th>
                      <th className="text-left px-6 py-3 font-semibold text-foreground">Alerts</th>
                      <th className="text-left px-6 py-3 font-semibold text-foreground">Time</th>
                      <th className="text-left px-6 py-3 font-semibold text-foreground">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStudents.map((student, index) => {
                      const colors = getRiskColor(student.riskScore)
                      return (
                        <tr
                          key={student.id}
                          className={`border-b border-slate-200 hover:bg-slate-50 ${
                            index % 2 === 0 ? 'bg-white' : 'bg-slate-50'
                          }`}
                        >
                          <td className="px-6 py-4 font-medium text-foreground">{student.name}</td>
                          <td className="px-6 py-4 text-muted-foreground">{student.examName}</td>
                          <td className="px-6 py-4">
                            <Badge className={`${colors.badge} ${colors.text}`}>
                              {student.riskScore} - {getRiskLabel(student.riskScore)}
                            </Badge>
                          </td>
                          <td className="px-6 py-4">
                            <span className={student.alerts > 0 ? 'text-red-600 font-semibold' : 'text-green-600'}>
                              {student.alerts}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-muted-foreground">{student.timeRemaining}</td>
                          <td className="px-6 py-4">
                            <Button size="sm" className="bg-primary hover:bg-primary/90">
                              Monitor
                            </Button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
