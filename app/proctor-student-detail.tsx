'use client'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, AlertTriangle, Camera, Mic, MoreVertical } from 'lucide-react'

interface Event {
  timestamp: string
  event: string
  severity: 'info' | 'warning' | 'critical'
}

const mockEvents: Event[] = [
  { timestamp: '14:32:15', event: 'Multiple windows detected', severity: 'critical' },
  { timestamp: '14:31:45', event: 'Head outside frame for 5 seconds', severity: 'warning' },
  { timestamp: '14:28:30', event: 'Excessive eye movement detected', severity: 'warning' },
  { timestamp: '14:25:10', event: 'Mouse activity detected', severity: 'info' },
  { timestamp: '14:22:45', event: 'Document on desk identified', severity: 'warning' },
  { timestamp: '14:18:20', event: 'Exam started', severity: 'info' },
]

export default function ProcterStudentDetail() {
  const riskScore = 78
  const studentName = 'Michael Chen'
  const examName = 'Chemistry Quiz'

  const getRiskColor = (score: number) => {
    if (score < 30) return 'bg-green-100 text-green-800'
    if (score < 60) return 'bg-yellow-100 text-yellow-800'
    if (score < 85) return 'bg-orange-100 text-orange-800'
    return 'bg-red-100 text-red-800'
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'info':
        return 'bg-blue-50 border-blue-200'
      case 'warning':
        return 'bg-yellow-50 border-yellow-200'
      case 'critical':
        return 'bg-red-50 border-red-200'
    }
  }

  const getSeverityBadgeColor = (severity: string) => {
    switch (severity) {
      case 'info':
        return 'bg-blue-100 text-blue-800'
      case 'warning':
        return 'bg-yellow-100 text-yellow-800'
      case 'critical':
        return 'bg-red-100 text-red-800'
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-foreground">{studentName}</h1>
              <p className="text-sm text-muted-foreground">{examName}</p>
            </div>
          </div>
          <Button variant="outline" size="sm">
            <MoreVertical className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 space-y-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Video Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Video Feed */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Live Video Feed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-slate-900 rounded-lg aspect-video flex items-center justify-center mb-4">
                  <Camera className="w-12 h-12 text-slate-400" />
                </div>
                <div className="flex gap-2">
                  <Button size="sm" className="bg-primary hover:bg-primary/90">
                    <Mic className="w-4 h-4 mr-1" />
                    Mute Audio
                  </Button>
                  <Button size="sm" variant="outline">
                    Take Screenshot
                  </Button>
                  <Button size="sm" variant="outline">
                    Flag Violation
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Event Timeline */}
            <Card>
              <CardHeader>
                <CardTitle>Detected Events Timeline</CardTitle>
                <CardDescription>All suspicious activities and alerts in chronological order</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockEvents.map((event, index) => (
                    <div
                      key={index}
                      className={`flex gap-4 p-3 rounded-lg border ${getSeverityColor(event.severity)}`}
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-medium text-muted-foreground">{event.timestamp}</span>
                          <Badge className={getSeverityBadgeColor(event.severity)} variant="outline">
                            {event.severity.charAt(0).toUpperCase() + event.severity.slice(1)}
                          </Badge>
                        </div>
                        <p className="text-sm font-medium text-foreground">{event.event}</p>
                      </div>
                      {event.severity === 'critical' && (
                        <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-1" />
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Risk Score Meter */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Risk Assessment</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">Overall Risk</span>
                    <Badge className={getRiskColor(riskScore)}>
                      {riskScore}%
                    </Badge>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full ${
                        riskScore < 30
                          ? 'bg-green-500'
                          : riskScore < 60
                            ? 'bg-yellow-500'
                            : riskScore < 85
                              ? 'bg-orange-500'
                              : 'bg-red-500'
                      }`}
                      style={{ width: `${riskScore}%` }}
                    ></div>
                  </div>
                </div>

                {/* Risk Breakdown */}
                <div className="space-y-2 pt-4 border-t border-slate-200">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-medium text-foreground">Behavior Analysis</span>
                      <span className="text-muted-foreground">45%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div className="bg-orange-500 h-2 rounded-full" style={{ width: '45%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-medium text-foreground">Environmental Factors</span>
                      <span className="text-muted-foreground">30%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '30%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-medium text-foreground">Technical Anomalies</span>
                      <span className="text-muted-foreground">22%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '22%' }}></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Exam Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Exam Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Exam Type</p>
                  <p className="font-medium text-foreground">Multiple Choice</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Time Remaining</p>
                  <p className="font-medium text-foreground">28 minutes 45 seconds</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Questions Answered</p>
                  <p className="font-medium text-foreground">12 out of 30</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Browser</p>
                  <p className="font-medium text-foreground">Chrome 121.0</p>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="space-y-2">
              <Button className="w-full bg-primary hover:bg-primary/90">
                Send Message
              </Button>
              <Button variant="outline" className="w-full bg-transparent">
                Generate Report
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
