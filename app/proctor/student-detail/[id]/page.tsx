'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, AlertCircle, Video } from 'lucide-react'

type RiskLevel = 'Low' | 'Medium' | 'High' | 'Critical'
type EventSeverity = 'Info' | 'Warning' | 'Critical'

interface Event {
  id: string
  timestamp: string
  event: string
  severity: EventSeverity
}

const STUDENT_DETAILS = {
  name: 'Sarah Chen',
  riskLevel: 'Critical' as RiskLevel,
  examProgress: 45,
  timeRemaining: '1h 15m',
}

const EVENT_LOG: Event[] = [
  { id: '1', timestamp: '14:35:42', event: 'Tab switch detected', severity: 'Critical' },
  { id: '2', timestamp: '14:34:28', event: 'Multiple faces detected in frame', severity: 'Warning' },
  { id: '3', timestamp: '14:33:15', event: 'Camera moved suddenly', severity: 'Warning' },
  { id: '4', timestamp: '14:32:00', event: 'Exam started', severity: 'Info' },
  { id: '5', timestamp: '14:31:45', event: 'Pre-exam verification completed', severity: 'Info' },
]

const getRiskColor = (risk: RiskLevel) => {
  switch (risk) {
    case 'Low':
      return 'text-status-success'
    case 'Medium':
      return 'text-status-warning'
    case 'High':
      return 'text-orange-600'
    case 'Critical':
      return 'text-status-danger'
  }
}

const getRiskBgColor = (risk: RiskLevel) => {
  switch (risk) {
    case 'Low':
      return 'bg-status-success/20'
    case 'Medium':
      return 'bg-status-warning/20'
    case 'High':
      return 'bg-orange-100'
    case 'Critical':
      return 'bg-status-danger/20'
  }
}

const getSeverityBgColor = (severity: EventSeverity) => {
  switch (severity) {
    case 'Info':
      return 'bg-blue-100'
    case 'Warning':
      return 'bg-status-warning/20'
    case 'Critical':
      return 'bg-status-danger/20'
  }
}

const getSeverityTextColor = (severity: EventSeverity) => {
  switch (severity) {
    case 'Info':
      return 'text-blue-700'
    case 'Warning':
      return 'text-status-warning'
    case 'Critical':
      return 'text-status-danger'
  }
}

export default function StudentDetailPage({ params }: { params: { id: string } }) {
  const [riskScore, setRiskScore] = useState(75)

  useEffect(() => {
    const interval = setInterval(() => {
      setRiskScore((prev) => {
        const change = (Math.random() - 0.5) * 10
        return Math.max(0, Math.min(100, prev + change))
      })
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Top Bar */}
      <div className="border-b border-border bg-card shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm" onClick={() => window.location.href = '/proctor/dashboard'}>
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <h1 className="text-xl font-bold text-foreground">{STUDENT_DETAILS.name}</h1>
              <p className="text-xs text-muted-foreground">Student ID: {params.id}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Time Left:</span>
            <span className="text-lg font-semibold text-foreground">{STUDENT_DETAILS.timeRemaining}</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Video and Risk Meter */}
          <div className="lg:col-span-2 space-y-6">
            {/* Video Panel */}
            <Card className="overflow-hidden border-2 border-primary/30">
              <div className="aspect-video bg-muted flex items-center justify-center relative">
                <Video className="w-12 h-12 text-muted-foreground" />
                <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-sm text-white font-medium">Live</span>
                </div>
                <div className="absolute top-4 right-4 flex items-center gap-2">
                  <div className="w-3 h-3 bg-status-danger rounded-full animate-pulse" />
                  <span className="text-sm text-white font-medium">Recording</span>
                </div>
              </div>
            </Card>

            {/* Risk Meter */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Risk Assessment Score</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Current Risk Level</span>
                    <span className={`text-lg font-bold ${getRiskColor(STUDENT_DETAILS.riskLevel)}`}>
                      {STUDENT_DETAILS.riskLevel}
                    </span>
                  </div>
                  <div className={`w-full rounded-full h-3 ${getRiskBgColor(STUDENT_DETAILS.riskLevel)} relative overflow-hidden`}>
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        riskScore > 75
                          ? 'bg-status-danger'
                          : riskScore > 50
                            ? 'bg-orange-500'
                            : riskScore > 25
                              ? 'bg-status-warning'
                              : 'bg-status-success'
                      }`}
                      style={{ width: `${riskScore}%` }}
                    />
                  </div>
                  <div className="text-xs text-muted-foreground mt-2">Score: {Math.round(riskScore)}/100</div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Exam Progress</p>
                    <p className="text-2xl font-bold text-foreground">{STUDENT_DETAILS.examProgress}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Questions Remaining</p>
                    <p className="text-2xl font-bold text-foreground">8</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Event Log */}
          <div>
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-lg">Event Log</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {EVENT_LOG.map((event) => (
                    <div
                      key={event.id}
                      className={`p-3 rounded-lg ${getSeverityBgColor(event.severity)} border border-transparent`}
                    >
                      <div className="flex items-start gap-2 mb-1">
                        <div className="flex-1">
                          <p className={`text-xs font-semibold ${getSeverityTextColor(event.severity)}`}>
                            {event.severity === 'Critical' && <AlertCircle className="w-3 h-3 inline mr-1" />}
                            {event.severity}
                          </p>
                        </div>
                      </div>
                      <p className="text-sm text-foreground font-medium">{event.event}</p>
                      <p className="text-xs text-muted-foreground mt-1">{event.timestamp}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
