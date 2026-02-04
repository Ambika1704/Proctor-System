'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { LogOut, AlertCircle, AlertTriangle, Video } from 'lucide-react'

type RiskLevel = 'Low' | 'Medium' | 'High' | 'Critical'

interface StudentData {
  id: string
  name: string
  riskLevel: RiskLevel
  examProgress: number
}

const STUDENT_DATA: StudentData[] = [
  { id: '1', name: 'Alex Johnson', riskLevel: 'Low', examProgress: 60 },
  { id: '2', name: 'Sarah Chen', riskLevel: 'Critical', examProgress: 45 },
  { id: '3', name: 'Michael Brown', riskLevel: 'High', examProgress: 75 },
  { id: '4', name: 'Emma Davis', riskLevel: 'Medium', examProgress: 50 },
  { id: '5', name: 'James Wilson', riskLevel: 'Low', examProgress: 80 },
  { id: '6', name: 'Lisa Anderson', riskLevel: 'High', examProgress: 30 },
]

export default function ProctorDashboard() {
  const [filterRisk, setFilterRisk] = useState<'all' | RiskLevel>('all')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredStudents = STUDENT_DATA.filter((student) => {
    const matchesRisk = filterRisk === 'all' || student.riskLevel === filterRisk
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesRisk && matchesSearch
  })

  const getRiskColor = (risk: RiskLevel) => {
    switch (risk) {
      case 'Low':
        return 'bg-status-success/15 border-status-success/25'
      case 'Medium':
        return 'bg-status-warning/15 border-status-warning/25'
      case 'High':
        return 'bg-orange-500/15 border-orange-500/25'
      case 'Critical':
        return 'bg-status-danger/15 border-status-danger/25'
    }
  }

  const getRiskTextColor = (risk: RiskLevel) => {
    switch (risk) {
      case 'Low':
        return 'text-status-success'
      case 'Medium':
        return 'text-status-warning'
      case 'High':
        return 'text-orange-400'
      case 'Critical':
        return 'text-status-danger'
    }
  }

  const getRiskBadgeColor = (risk: RiskLevel) => {
    switch (risk) {
      case 'Low':
        return 'bg-status-success/20 text-status-success'
      case 'Medium':
        return 'bg-status-warning/20 text-status-warning'
      case 'High':
        return 'bg-orange-500/20 text-orange-400'
      case 'Critical':
        return 'bg-status-danger/20 text-status-danger'
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Top Bar */}
      <div className="border-b border-primary/20 bg-gradient-to-r from-card to-card/95 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Proctor Monitoring Dashboard</h1>
            <p className="text-sm text-muted-foreground mt-1">{filteredStudents.length} students active</p>
          </div>
          <Button variant="outline" size="sm" className="rounded-lg border-primary/15 hover:border-primary/25 hover:bg-secondary bg-transparent" onClick={() => window.location.href = '/'}>
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <Input
            placeholder="Search student name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="md:max-w-sm bg-secondary border-primary/15 text-foreground placeholder:text-muted-foreground rounded-lg"
          />
          <div className="flex gap-2">
            <Button
              variant={filterRisk === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilterRisk('all')}
            >
              All
            </Button>
            <Button
              variant={filterRisk === 'High' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilterRisk('High')}
            >
              High Risk
            </Button>
            <Button
              variant={filterRisk === 'Critical' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilterRisk('Critical')}
            >
              Critical
            </Button>
          </div>
        </div>

        {/* Student Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStudents.map((student) => (
            <div
              key={student.id}
              onClick={() => window.location.href = `/proctor/student-detail/${student.id}`}
              className="cursor-pointer group card-premium p-0 overflow-hidden"
            >
              {/* Video Preview */}
              <div className="relative aspect-video bg-secondary flex items-center justify-center overflow-hidden border-b border-primary/10">
                <Video className="w-8 h-8 text-muted-foreground" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/10 group-hover:from-transparent group-hover:to-black/20 transition-all" />
                {(student.riskLevel === 'High' || student.riskLevel === 'Critical') && (
                  <div className="absolute top-2 right-2">
                    {student.riskLevel === 'Critical' ? (
                      <AlertCircle className="w-6 h-6 text-status-danger animate-pulse" />
                    ) : (
                      <AlertTriangle className="w-6 h-6 text-orange-500" />
                    )}
                  </div>
                )}
              </div>

              {/* Card Content */}
              <div className="p-4 space-y-3">
                <div>
                  <h3 className="font-semibold text-foreground truncate">{student.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">ID: {student.id}</p>
                </div>

                {/* Risk Score Badge */}
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Risk Level</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getRiskBadgeColor(student.riskLevel)}`}>
                    {student.riskLevel}
                  </span>
                </div>

                {/* Progress Bar */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-muted-foreground">Exam Progress</span>
                    <span className="text-xs font-medium text-foreground">{student.examProgress}%</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div
                      className="h-full bg-primary rounded-full transition-all"
                      style={{ width: `${student.examProgress}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredStudents.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No students matching your filters.</p>
          </div>
        )}
      </div>
    </div>
  )
}
