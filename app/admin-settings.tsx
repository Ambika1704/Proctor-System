'use client'

import React from "react"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Settings, ToggleLeft as Toggle, Clock, Database, Bell } from 'lucide-react'

interface Setting {
  id: string
  name: string
  description: string
  enabled: boolean
  icon: React.ReactNode
}

export default function AdminSettings() {
  const [settings, setSettings] = useState<Setting[]>([
    {
      id: 'facial_recognition',
      name: 'Facial Recognition',
      description: 'Verify student identity using face detection and recognition',
      enabled: true,
      icon: <Settings className="w-5 h-5" />,
    },
    {
      id: 'gaze_tracking',
      name: 'Gaze Tracking',
      description: 'Monitor where the student is looking on screen',
      enabled: true,
      icon: <Settings className="w-5 h-5" />,
    },
    {
      id: 'object_detection',
      name: 'Object Detection',
      description: 'Detect unauthorized objects (books, phones, etc.) in frame',
      enabled: true,
      icon: <Settings className="w-5 h-5" />,
    },
    {
      id: 'audio_monitoring',
      name: 'Audio Monitoring',
      description: 'Monitor audio for suspicious sounds or voices',
      enabled: true,
      icon: <Settings className="w-5 h-5" />,
    },
    {
      id: 'screen_recording',
      name: 'Screen Recording',
      description: 'Record student screen activity during exam',
      enabled: true,
      icon: <Settings className="w-5 h-5" />,
    },
    {
      id: 'browser_lock',
      name: 'Browser Lock',
      description: 'Prevent switching between browser tabs and applications',
      enabled: true,
      icon: <Settings className="w-5 h-5" />,
    },
  ])

  const [dataRetention, setDataRetention] = useState('90')
  const [alertThreshold, setAlertThreshold] = useState('50')

  const toggleSetting = (id: string) => {
    setSettings(
      settings.map((setting) =>
        setting.id === id ? { ...setting, enabled: !setting.enabled } : setting,
      ),
    )
  }

  const enabledCount = settings.filter((s) => s.enabled).length

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <Settings className="w-8 h-8" />
            System Settings
          </h1>
          <p className="text-muted-foreground">Configure ProctorAI monitoring features and data policies</p>
        </div>

        {/* Overview */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground mb-1">Monitoring Features</p>
              <p className="text-2xl font-bold text-foreground">{enabledCount}/{settings.length}</p>
              <p className="text-xs text-muted-foreground mt-2">Features enabled</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground mb-1">Data Retention</p>
              <p className="text-2xl font-bold text-foreground">{dataRetention}</p>
              <p className="text-xs text-muted-foreground mt-2">Days</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground mb-1">Alert Threshold</p>
              <p className="text-2xl font-bold text-foreground">{alertThreshold}</p>
              <p className="text-xs text-muted-foreground mt-2">Risk score</p>
            </CardContent>
          </Card>
        </div>

        {/* Monitoring Features */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Toggle className="w-5 h-5" />
              Monitoring Features
            </CardTitle>
            <CardDescription>
              Configure which monitoring features are available to proctors
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {settings.map((setting) => (
              <div
                key={setting.id}
                className="flex items-center justify-between p-4 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-start gap-3 flex-1">
                  <div className="mt-0.5 text-primary">{setting.icon}</div>
                  <div>
                    <p className="font-semibold text-foreground">{setting.name}</p>
                    <p className="text-sm text-muted-foreground">{setting.description}</p>
                  </div>
                </div>
                <button
                  onClick={() => toggleSetting(setting.id)}
                  className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                    setting.enabled ? 'bg-primary' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                      setting.enabled ? 'translate-x-7' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Data Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="w-5 h-5" />
              Data Management
            </CardTitle>
            <CardDescription>Configure data retention and archiving policies</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="retention">Data Retention Period (days)</Label>
              <div className="flex gap-2">
                <Input
                  id="retention"
                  type="number"
                  value={dataRetention}
                  onChange={(e) => setDataRetention(e.target.value)}
                  min="0"
                  max="365"
                  className="flex-1"
                />
                <span className="text-sm text-muted-foreground py-2 px-3 bg-slate-100 rounded">days</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Exam data and recordings will be automatically deleted after this period
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="archive">Archive Automatically</Label>
              <select className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-foreground">
                <option>After 30 days</option>
                <option>After 60 days</option>
                <option>After 90 days</option>
                <option>Never archive</option>
              </select>
            </div>

            <div className="pt-4 border-t border-slate-200">
              <Button variant="outline" className="gap-2 bg-transparent">
                <Database className="w-4 h-4" />
                Download Data Report
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Alert Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Alert Configuration
            </CardTitle>
            <CardDescription>Configure when proctors should be notified</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="threshold">Risk Score Alert Threshold</Label>
              <div className="flex gap-3 items-center">
                <input
                  id="threshold"
                  type="range"
                  min="0"
                  max="100"
                  value={alertThreshold}
                  onChange={(e) => setAlertThreshold(e.target.value)}
                  className="flex-1"
                />
                <span className="text-sm font-semibold text-foreground px-3 py-2 bg-primary text-white rounded">
                  {alertThreshold}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Proctors will be notified when a student's risk score exceeds this value
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notification">Notification Method</Label>
              <select className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-foreground">
                <option>Email & In-App</option>
                <option>Email Only</option>
                <option>In-App Only</option>
                <option>SMS & Email</option>
              </select>
            </div>

            <div className="flex items-center gap-2 p-3 rounded-lg bg-blue-50 border border-blue-200">
              <Bell className="w-4 h-4 text-blue-600" />
              <p className="text-sm text-blue-900">
                Critical violations (high-risk activities) will always trigger immediate alerts
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Time Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Exam Settings
            </CardTitle>
            <CardDescription>Configure general exam parameters</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="grace">Grace Period (minutes)</Label>
                <Input
                  id="grace"
                  type="number"
                  defaultValue="5"
                  min="0"
                  max="30"
                />
                <p className="text-xs text-muted-foreground">
                  Additional time before proctoring enforcement begins
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="review">Post-Exam Review Period (days)</Label>
                <Input
                  id="review"
                  type="number"
                  defaultValue="7"
                  min="1"
                  max="30"
                />
                <p className="text-xs text-muted-foreground">
                  Time for proctors to review flagged exams
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button variant="outline" className="flex-1 bg-transparent">
            Reset to Defaults
          </Button>
          <Button className="flex-1 bg-primary hover:bg-primary/90">
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  )
}
