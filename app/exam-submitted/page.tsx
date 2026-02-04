'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle2, Home } from 'lucide-react'

export default function ExamSubmitted() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardContent className="pt-12 pb-12 text-center space-y-6">
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/30 rounded-full blur-xl" />
              <CheckCircle2 className="w-20 h-20 text-primary relative" />
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl font-bold">Exam Submitted</h1>
            <p className="text-muted-foreground">
              Your exam has been successfully submitted and recorded.
            </p>
          </div>

          <div className="bg-card border border-primary/20 rounded-lg p-4 space-y-2">
            <p className="text-sm text-muted-foreground">
              Your answers have been saved and your exam session has been logged with AI monitoring data.
            </p>
          </div>

          <Button
            onClick={() => {
              window.location.href = '/'
            }}
            className="w-full"
          >
            <Home className="w-4 h-4 mr-2" />
            Return to Dashboard
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
