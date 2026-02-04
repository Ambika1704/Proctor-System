'use client'

import React from "react"

import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Video, Mic, Wifi, Eye } from 'lucide-react'

type CheckStatus = 'pending' | 'success' | 'failed'

interface SystemCheck {
  name: string
  icon: React.ReactNode
  status: CheckStatus
}

const StatusBadge = ({ status }: { status: CheckStatus }) => {
  const baseClasses = 'px-3 py-1 rounded-full text-xs font-semibold'
  
  switch (status) {
    case 'pending':
      return <span className={`${baseClasses} bg-muted text-muted-foreground`}>Pending</span>
    case 'success':
      return <span className={`${baseClasses} bg-status-success/15 text-status-success`}>Success</span>
    case 'failed':
      return <span className={`${baseClasses} bg-status-danger/15 text-status-danger`}>Failed</span>
  }
}

export default function PreExamCheck() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [cameraStatus, setCameraStatus] = useState<CheckStatus>('pending')
  const [micStatus, setMicStatus] = useState<CheckStatus>('pending')
  const [internetStatus, setInternetStatus] = useState<CheckStatus>('pending')
  const [browserFocusStatus, setBrowserFocusStatus] = useState<CheckStatus>('pending')

  // Check camera and microphone access
  useEffect(() => {
    const checkMediaAccess = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        })

        // If successful, both camera and mic are accessible
        setCameraStatus('success')
        setMicStatus('success')

        // Display camera preview
        if (videoRef.current) {
          videoRef.current.srcObject = stream
        }

        // Store stream for cleanup
        return stream
      } catch (error) {
        console.log('[v0] Media access denied:', error)
        if ((error as any).name === 'NotAllowedError') {
          setCameraStatus('failed')
          setMicStatus('failed')
        } else if ((error as any).name === 'NotFoundError') {
          setCameraStatus('failed')
          setMicStatus('failed')
        }
        return null
      }
    }

    checkMediaAccess()

    // Cleanup on unmount
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream
        stream.getTracks().forEach((track) => track.stop())
      }
    }
  }, [])

  // Check internet connection
  useEffect(() => {
    const updateInternetStatus = () => {
      if (navigator.onLine) {
        setInternetStatus('success')
      } else {
        setInternetStatus('failed')
      }
    }

    updateInternetStatus()

    window.addEventListener('online', () => setInternetStatus('success'))
    window.addEventListener('offline', () => setInternetStatus('failed'))

    return () => {
      window.removeEventListener('online', () => setInternetStatus('success'))
      window.removeEventListener('offline', () => setInternetStatus('failed'))
    }
  }, [])

  // Check browser focus
  useEffect(() => {
    const updateBrowserFocus = () => {
      if (document.visibilityState === 'visible') {
        setBrowserFocusStatus('success')
      } else {
        setBrowserFocusStatus('failed')
      }
    }

    updateBrowserFocus()

    document.addEventListener('visibilitychange', updateBrowserFocus)

    return () => {
      document.removeEventListener('visibilitychange', updateBrowserFocus)
    }
  }, [])

  // Determine if all checks passed
  const allChecksPassed =
    cameraStatus === 'success' &&
    micStatus === 'success' &&
    internetStatus === 'success' &&
    browserFocusStatus === 'success'

  const checks: SystemCheck[] = [
    {
      name: 'Camera Access',
      icon: <Video className="w-5 h-5 text-primary" />,
      status: cameraStatus,
    },
    {
      name: 'Microphone Access',
      icon: <Mic className="w-5 h-5 text-primary" />,
      status: micStatus,
    },
    {
      name: 'Internet Connection',
      icon: <Wifi className="w-5 h-5 text-primary" />,
      status: internetStatus,
    },
    {
      name: 'Browser Focus',
      icon: <Eye className="w-5 h-5 text-primary" />,
      status: browserFocusStatus,
    },
  ]

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md card-premium p-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-2">Pre-Exam System Check</h2>
          <p className="text-sm text-muted-foreground">
            Please ensure all systems are ready before starting the exam
          </p>
        </div>

        <div className="space-y-6">
          {/* Camera Preview */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-foreground">Camera Preview</label>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full rounded-lg bg-secondary aspect-video object-cover border border-primary/15"
            />
          </div>

          {/* System Checks */}
          <div className="space-y-2">
            {checks.map((check) => (
              <div
                key={check.name}
                className="flex items-center justify-between p-3 rounded-lg border border-primary/10 bg-secondary hover:border-primary/15 transition-colors"
              >
                <div className="flex items-center gap-3">
                  {check.icon}
                  <span className="text-sm font-medium text-foreground">{check.name}</span>
                </div>
                <StatusBadge status={check.status} />
              </div>
            ))}
          </div>

          {/* Warning Message if not all checks passed */}
          {!allChecksPassed && (
            <div className="p-3 rounded-lg bg-status-warning/10 border border-status-warning/20">
              <p className="text-sm text-status-warning font-medium">
                Please resolve all checks before starting the exam.
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col gap-3 pt-4">
            <Button
              disabled={!allChecksPassed}
              className="rounded-lg h-10"
              onClick={() => {
                window.location.href = '/exam'
              }}
            >
              {allChecksPassed ? 'Start Exam' : 'Complete All Checks'}
            </Button>
            <Button
              variant="outline"
              className="rounded-lg h-10 border-primary/15 hover:border-primary/25 hover:bg-secondary bg-transparent"
              onClick={() => {
                window.location.href = '/'
              }}
            >
              Back to Dashboard
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
