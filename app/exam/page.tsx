'use client'

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ChevronLeft, ChevronRight, Clock, AlertCircle, Video } from 'lucide-react'

const EXAM_QUESTIONS = [
  {
    id: 1,
    text: 'What is the capital of France?',
    options: ['London', 'Berlin', 'Paris', 'Madrid'],
    correct: 2,
  },
  {
    id: 2,
    text: 'Which planet is known as the Red Planet?',
    options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
    correct: 1,
  },
  {
    id: 3,
    text: 'Who wrote "Romeo and Juliet"?',
    options: ['Mark Twain', 'Jane Austen', 'William Shakespeare', 'Charles Dickens'],
    correct: 2,
  },
  {
    id: 4,
    text: 'What is the largest ocean on Earth?',
    options: ['Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean', 'Pacific Ocean'],
    correct: 3,
  },
  {
    id: 5,
    text: 'In what year did World War II end?',
    options: ['1943', '1944', '1945', '1946'],
    correct: 2,
  },
]

const EXAM_DURATION = 10 * 60 // 10 minutes in seconds

type RiskLevel = 'Low' | 'Medium' | 'High' | 'Critical'

export default function ExamPage() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({})
  const [timeRemaining, setTimeRemaining] = useState(EXAM_DURATION)
  const [riskLevel, setRiskLevel] = useState<RiskLevel>('Low')
  const [showCamera, setShowCamera] = useState(true)
  const [tabSwitchDetected, setTabSwitchDetected] = useState(false)
  const [monitoringActive, setMonitoringActive] = useState(true)

  // Setup camera stream
  useEffect(() => {
    const setupCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true })
        if (videoRef.current) {
          videoRef.current.srcObject = stream
        }
      } catch (error) {
        console.log('[v0] Camera access denied:', error)
      }
    }

    setupCamera()

    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream
        stream.getTracks().forEach((track) => track.stop())
      }
    }
  }, [])

  // Timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          window.location.href = '/exam-submitted'
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  // Monitor browser focus (tab switch detection)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        setTabSwitchDetected(true)
        setRiskLevel('Critical')
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [])

  // Simulate risk level changes (when not detected as tab switch)
  useEffect(() => {
    const riskInterval = setInterval(() => {
      if (!tabSwitchDetected) {
        const risks: RiskLevel[] = ['Low', 'Medium', 'High']
        setRiskLevel(risks[Math.floor(Math.random() * risks.length)])
      }
    }, 5000)

    return () => clearInterval(riskInterval)
  }, [tabSwitchDetected])

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  }

  const getRiskColor = (risk: RiskLevel) => {
    switch (risk) {
      case 'Low':
        return 'bg-status-success/15 text-status-success border-status-success/25'
      case 'Medium':
        return 'bg-status-warning/15 text-status-warning border-status-warning/25'
      case 'High':
        return 'bg-orange-500/15 text-orange-400 border-orange-500/25'
      case 'Critical':
        return 'bg-status-danger/15 text-status-danger border-status-danger/25'
    }
  }

  const handleSelectAnswer = (optionIndex: number) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion]: optionIndex,
    })
  }

  const handleNext = () => {
    if (currentQuestion < EXAM_QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleSubmit = () => {
    window.location.href = '/exam-submitted'
  }

  const question = EXAM_QUESTIONS[currentQuestion]
  const isLastQuestion = currentQuestion === EXAM_QUESTIONS.length - 1

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top Fixed Bar */}
      <div className="fixed top-0 left-0 right-0 bg-gradient-to-r from-card to-card/95 border-b border-primary/20 z-50 backdrop-blur-sm shadow-lg">
        <div className="flex items-center justify-between px-6 py-3">
          {/* Left: Exam Title */}
          <div className="flex-1">
            <h1 className="text-lg font-semibold text-foreground">Certified Exam 2024</h1>
            <p className="text-xs text-muted-foreground">Question {currentQuestion + 1} of {EXAM_QUESTIONS.length}</p>
          </div>

          {/* Center: Timer */}
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary border border-primary/15">
            <Clock className="w-4 h-4 text-primary" />
            <span className="font-mono font-semibold text-sm text-foreground">{formatTime(timeRemaining)}</span>
          </div>

          {/* Right: Risk Level & Monitoring */}
          <div className="flex-1 flex items-center justify-end gap-4">
            <div className={`px-4 py-2 rounded-lg border ${getRiskColor(riskLevel)} flex items-center gap-2`}>
              <AlertCircle className="w-4 h-4" />
              <span className="text-sm font-medium">Risk: {riskLevel}</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-status-success/15 border border-status-success/25">
              <div className="w-2 h-2 rounded-full bg-status-success animate-pulse" />
              <span className="text-xs text-status-success font-medium">Monitoring</span>
            </div>
          </div>
        </div>
      </div>

      {/* Webcam Preview Box */}
      {showCamera && (
        <div className="fixed top-20 right-6 w-48 h-36 rounded-lg overflow-hidden border border-primary/15 bg-secondary shadow-md z-40">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
          />
          <button
            onClick={() => setShowCamera(false)}
            className="absolute top-2 right-2 w-6 h-6 bg-muted/80 hover:bg-muted rounded flex items-center justify-center text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            ×
          </button>
        </div>
      )}

      {/* Tab Switch Warning */}
      {tabSwitchDetected && (
        <div className="fixed top-0 left-0 right-0 bg-status-danger backdrop-blur-sm z-50 px-6 py-3 flex items-center gap-3 shadow-lg">
          <AlertCircle className="w-5 h-5 text-white flex-shrink-0" />
          <span className="text-white font-semibold">Tab switch detected. Monitoring flagged.</span>
        </div>
      )}

      {/* Main Content Area */}
      <div className="pt-28 pb-8 px-6">
        <div className="max-w-2xl mx-auto">
          {/* Exam Card */}
          <div className="card-premium p-8">
            {/* Question */}
            <div className="mb-8">
              <div className="inline-block px-3 py-1 rounded-full bg-primary/15 border border-primary/25 mb-4">
                <span className="text-xs font-semibold text-primary">Question {currentQuestion + 1}</span>
              </div>
              <h2 className="text-2xl font-semibold mb-8 leading-relaxed text-foreground">{question.text}</h2>

              {/* MCQ Options */}
              <div className="space-y-3">
                {question.options.map((option, index) => (
                  <label
                    key={index}
                    className={`flex items-center gap-4 p-4 rounded-lg border cursor-pointer transition-colors ${
                      selectedAnswers[currentQuestion] === index
                        ? 'border-primary/30 bg-primary/10'
                        : 'border-primary/10 bg-secondary hover:border-primary/20'
                    }`}
                  >
                    <input
                      type="radio"
                      name="answer"
                      checked={selectedAnswers[currentQuestion] === index}
                      onChange={() => handleSelectAnswer(index)}
                      className="w-4 h-4 cursor-pointer accent-primary"
                    />
                    <span className="text-base text-foreground">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex gap-3 mt-10 pt-6 border-t border-primary/10">
              <Button
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                variant="outline"
                className="flex items-center gap-2 rounded-lg border-primary/30 hover:border-primary/50 bg-transparent hover:bg-primary/5"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </Button>

              {!isLastQuestion ? (
                <Button
                  onClick={handleNext}
                  className="ml-auto flex items-center gap-2 rounded-lg"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  className="ml-auto rounded-lg"
                >
                  Submit Exam
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
