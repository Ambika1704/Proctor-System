'use client'

import { useState, useEffect } from 'react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { AlertCircle, Circle } from 'lucide-react'

type RiskLevel = 'low' | 'medium' | 'high' | 'critical'

export default function ExamineeExam() {
  const [timeRemaining, setTimeRemaining] = useState(3600) // 60 minutes
  const [riskLevel, setRiskLevel] = useState<RiskLevel>('low')

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const getRiskColor = (level: RiskLevel) => {
    switch (level) {
      case 'low':
        return 'bg-green-100 text-green-800'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800'
      case 'high':
        return 'bg-orange-100 text-orange-800'
      case 'critical':
        return 'bg-red-100 text-red-800'
    }
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Top Status Bar */}
      <div className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Circle className="w-2 h-2 fill-green-500 text-green-500" />
            <span className="text-sm font-medium text-foreground">Monitoring Active</span>
          </div>
        </div>

        <div className="text-lg font-semibold text-foreground">
          Time Remaining: {formatTime(timeRemaining)}
        </div>

        <Badge className={getRiskColor(riskLevel)}>
          Risk Level: {riskLevel.toUpperCase()}
        </Badge>
      </div>

      {/* Main Exam Content */}
      <div className="flex-1 bg-white p-6 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-bold text-foreground mb-2">Mathematics Final Exam</h1>
          <p className="text-muted-foreground mb-6">Question 1 of 30</p>

          {/* Question Card */}
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-foreground mb-4">
                    1. Solve the following equation for x:
                  </h2>
                  <p className="text-foreground mb-4 text-lg">
                    2x + 5 = 17
                  </p>
                </div>

                {/* Answer Options */}
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50">
                    <input type="radio" name="answer" className="w-4 h-4" />
                    <span className="text-foreground">x = 4</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50">
                    <input type="radio" name="answer" className="w-4 h-4" defaultChecked />
                    <span className="text-foreground">x = 6</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50">
                    <input type="radio" name="answer" className="w-4 h-4" />
                    <span className="text-foreground">x = 8</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50">
                    <input type="radio" name="answer" className="w-4 h-4" />
                    <span className="text-foreground">x = 12</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex justify-between items-center">
            <button className="px-6 py-2 text-foreground border border-slate-300 rounded-lg hover:bg-slate-50">
              Previous Question
            </button>
            <div className="flex gap-2">
              {[...Array(30)].map((_, i) => (
                <button
                  key={i}
                  className={`w-8 h-8 text-xs rounded border ${
                    i === 0
                      ? 'bg-primary text-white border-primary'
                      : i < 5
                        ? 'bg-green-50 border-green-200 text-green-700'
                        : 'bg-white border-slate-300'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <button className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90">
              Next Question
            </button>
          </div>
        </div>
      </div>

      {/* Monitoring Notification (bottom-left) */}
      <div className="fixed bottom-4 right-4 bg-slate-900 text-white px-4 py-3 rounded-lg flex items-center gap-2 shadow-lg">
        <AlertCircle className="w-4 h-4 flex-shrink-0" />
        <span className="text-sm">You are being monitored. Multiple desktops detected.</span>
      </div>
    </div>
  )
}
