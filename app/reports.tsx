'use client'

import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Download, Eye, Filter, Search } from 'lucide-react'

interface ExamReport {
  id: string
  student: string
  exam: string
  date: string
  riskScore: number
  status: 'passed' | 'flagged' | 'failed'
  alerts: number
}

const mockReports: ExamReport[] = [
  {
    id: '1',
    student: 'Alex Johnson',
    exam: 'Mathematics Final',
    date: '2024-02-01',
    riskScore: 12,
    status: 'passed',
    alerts: 0,
  },
  {
    id: '2',
    student: 'Emma Smith',
    exam: 'Physics Midterm',
    date: '2024-02-01',
    riskScore: 45,
    status: 'passed',
    alerts: 2,
  },
  {
    id: '3',
    student: 'Michael Chen',
    exam: 'Chemistry Quiz',
    date: '2024-01-31',
    riskScore: 78,
    status: 'flagged',
    alerts: 5,
  },
  {
    id: '4',
    student: 'Sarah Davis',
    exam: 'Biology Final',
    date: '2024-01-31',
    riskScore: 92,
    status: 'flagged',
    alerts: 8,
  },
  {
    id: '5',
    student: 'James Wilson',
    exam: 'History Essay',
    date: '2024-01-30',
    riskScore: 23,
    status: 'passed',
    alerts: 1,
  },
  {
    id: '6',
    student: 'Lisa Anderson',
    exam: 'English Literature',
    date: '2024-01-30',
    riskScore: 67,
    status: 'flagged',
    alerts: 4,
  },
  {
    id: '7',
    student: 'David Brown',
    exam: 'Computer Science',
    date: '2024-01-29',
    riskScore: 15,
    status: 'passed',
    alerts: 0,
  },
  {
    id: '8',
    student: 'Jessica Martinez',
    exam: 'Economics Final',
    date: '2024-01-29',
    riskScore: 88,
    status: 'failed',
    alerts: 7,
  },
]

type StatusFilter = 'all' | 'passed' | 'flagged' | 'failed'

export default function Reports() {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredReports = mockReports.filter((report) => {
    const matchesSearch =
      report.student.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.exam.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || report.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getRiskColor = (score: number) => {
    if (score < 30) return 'bg-green-100 text-green-800'
    if (score < 60) return 'bg-yellow-100 text-yellow-800'
    if (score < 85) return 'bg-orange-100 text-orange-800'
    return 'bg-red-100 text-red-800'
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'passed':
        return 'bg-green-50 text-green-700'
      case 'flagged':
        return 'bg-yellow-50 text-yellow-700'
      case 'failed':
        return 'bg-red-50 text-red-700'
    }
  }

  const passedCount = mockReports.filter((r) => r.status === 'passed').length
  const flaggedCount = mockReports.filter((r) => r.status === 'flagged').length
  const failedCount = mockReports.filter((r) => r.status === 'failed').length

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Exam Reports</h1>
          <p className="text-muted-foreground">View and manage completed exam reports</p>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground mb-1">Total Exams</p>
              <p className="text-2xl font-bold text-foreground">{mockReports.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground mb-1">Passed</p>
              <p className="text-2xl font-bold text-green-600">{passedCount}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground mb-1">Flagged</p>
              <p className="text-2xl font-bold text-yellow-600">{flaggedCount}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground mb-1">Failed</p>
              <p className="text-2xl font-bold text-red-600">{failedCount}</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex gap-3 flex-wrap items-center">
          <div className="flex-1 min-w-64 relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by student or exam..."
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Button
              variant={statusFilter === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setStatusFilter('all')}
            >
              All
            </Button>
            <Button
              variant={statusFilter === 'passed' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setStatusFilter('passed')}
            >
              Passed
            </Button>
            <Button
              variant={statusFilter === 'flagged' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setStatusFilter('flagged')}
            >
              Flagged
            </Button>
            <Button
              variant={statusFilter === 'failed' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setStatusFilter('failed')}
            >
              Failed
            </Button>
          </div>
        </div>

        {/* Reports Table */}
        <Card>
          <CardHeader className="border-b border-slate-200">
            <CardTitle>Completed Exams</CardTitle>
            <CardDescription>Showing {filteredReports.length} results</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="text-left px-6 py-3 font-semibold text-foreground">Student</th>
                    <th className="text-left px-6 py-3 font-semibold text-foreground">Exam</th>
                    <th className="text-left px-6 py-3 font-semibold text-foreground">Date</th>
                    <th className="text-left px-6 py-3 font-semibold text-foreground">Risk Score</th>
                    <th className="text-left px-6 py-3 font-semibold text-foreground">Status</th>
                    <th className="text-left px-6 py-3 font-semibold text-foreground">Alerts</th>
                    <th className="text-left px-6 py-3 font-semibold text-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredReports.map((report, index) => (
                    <tr
                      key={report.id}
                      className={`border-b border-slate-200 hover:bg-slate-50 transition-colors ${
                        index % 2 === 0 ? 'bg-white' : 'bg-slate-50'
                      }`}
                    >
                      <td className="px-6 py-4 font-medium text-foreground">{report.student}</td>
                      <td className="px-6 py-4 text-muted-foreground">{report.exam}</td>
                      <td className="px-6 py-4 text-muted-foreground">
                        {new Date(report.date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <Badge className={getRiskColor(report.riskScore)}>
                          {report.riskScore}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">
                        <Badge
                          variant="outline"
                          className={getStatusColor(report.status)}
                        >
                          {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">
                        <span className={report.alerts > 0 ? 'text-red-600 font-semibold' : 'text-green-600'}>
                          {report.alerts}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="gap-1 bg-transparent">
                            <Eye className="w-3 h-3" />
                            View
                          </Button>
                          <Button size="sm" variant="outline" className="gap-1 bg-transparent">
                            <Download className="w-3 h-3" />
                            PDF
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
