'use client'

import React from "react"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle2, AlertCircle, Camera, Mic, Wifi, Focus } from 'lucide-react'

interface SystemCheck {
  name: string
  status: 'success' | 'warning' | 'error'
  message: string
  icon: React.ReactNode
}

export default function ExamineeSetup() {
  const [systemChecks, setSystemChecks] = useState<SystemCheck[]>([
    {
      name: 'Camera',
      status: 'success',
      message: 'Camera is accessible and working',
      icon: <Camera className="w-5 h-5" />,
    },
    {
      name: 'Microphone',
      status: 'success',
      message: 'Microphone is accessible and working',
      icon: <Mic className="w-5 h-5" />,
    },
    {
      name: 'Internet Connection',
      status: 'success',
      message: 'Strong and stable connection detected',
      icon: <Wifi className="w-5 h-5" />,
    },
    {
      name: 'Browser Focus',
      status: 'warning',
      message: 'This tab must remain in focus during the exam',
      icon: <Focus className="w-5 h-5" />,
    },
  ])

  const allChecksPass = systemChecks.every((check) => check.status !== 'error')

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-foreground mb-2">Pre-Exam Setup</h1>
          <p className="text-muted-foreground">Please verify all system requirements before starting</p>
        </div>

        {/* Webcam Preview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Camera className="w-5 h-5 text-primary" />
              Webcam Preview
            </CardTitle>
            <CardDescription>Your webcam will be visible to the proctor during the exam</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-slate-900 rounded-lg aspect-video flex items-center justify-center mb-4 border-2 border-slate-700">
              <div className="text-center">
                <Camera className="w-12 h-12 text-slate-400 mx-auto mb-2" />
                <p className="text-slate-400 text-sm">Webcam Preview</p>
              </div>
            </div>
            <Button className="w-full bg-primary hover:bg-primary/90">
              Allow Camera Access
            </Button>
          </CardContent>
        </Card>

        {/* Audio Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mic className="w-5 h-5 text-primary" />
              Microphone Status
            </CardTitle>
            <CardDescription>Your audio will be monitored during the exam</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="text-sm font-medium">Microphone Connected</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>
              <Badge variant="outline" className="bg-green-50 text-green-700">
                Active
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* System Checks */}
        <Card>
          <CardHeader>
            <CardTitle>System Requirements Checklist</CardTitle>
            <CardDescription>All items must be verified before you can start the exam</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {systemChecks.map((check, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-200"
              >
                <div className="mt-0.5">
                  {check.status === 'success' && (
                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                  )}
                  {check.status === 'warning' && (
                    <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0" />
                  )}
                  {check.status === 'error' && (
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm text-foreground">{check.name}</p>
                  <p className="text-xs text-muted-foreground">{check.message}</p>
                </div>
                <Badge
                  variant="outline"
                  className={
                    check.status === 'success'
                      ? 'bg-green-50 text-green-700'
                      : check.status === 'warning'
                        ? 'bg-yellow-50 text-yellow-700'
                        : 'bg-red-50 text-red-700'
                  }
                >
                  {check.status === 'success' ? 'Verified' : check.status === 'warning' ? 'Warning' : 'Failed'}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button variant="outline" className="flex-1 bg-transparent">
            Cancel
          </Button>
          <Button
            className="flex-1 bg-primary hover:bg-primary/90"
            disabled={!allChecksPass}
          >
            Start Exam
          </Button>
        </div>
      </div>
    </div>
  )
}
