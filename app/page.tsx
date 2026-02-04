'use client'

import React from "react"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import NavigationHub from '@/components/navigation-hub'
import { Shield, UserCheck, Settings, EyeOff, Eye, Video, Mic, Wifi, Monitor } from 'lucide-react'

export default function Home() {
  const [currentPage, setCurrentPage] = useState('role-select')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [selectedRole, setSelectedRole] = useState('')

  const handleLogin = () => {
    if (username && password) {
      if (selectedRole === 'proctor') {
        window.location.href = '/proctor/dashboard'
      } else if (selectedRole === 'admin') {
        window.location.href = '/admin/dashboard'
      } else {
        setCurrentPage('dashboard')
      }
    }
  }

  const handleBackToRoles = () => {
    setCurrentPage('role-select');
    setUsername('');
    setPassword('');
    setShowPassword(false);
  }

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    setCurrentPage('login');
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      {currentPage === 'role-select' && (
        <div className="w-full max-w-4xl">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Shield className="w-8 h-8 text-primary" />
              <h1 className="text-4xl font-bold text-foreground">ProctorAI</h1>
            </div>
            <p className="text-xl text-muted-foreground">AI-Powered Exam Proctoring System</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Examinee Card */}
            <div
              className="cursor-pointer group card-premium p-8 transition-all"
              onClick={() => handleRoleSelect('examinee')}
            >
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-lg bg-primary/15 flex items-center justify-center group-hover:bg-primary/25 transition-colors">
                  <UserCheck className="w-8 h-8 text-primary" />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2 text-center">Examinee</h3>
              <p className="text-sm text-muted-foreground mb-4 text-center">Take an exam</p>
              <p className="text-sm text-muted-foreground text-center">
                Student account for taking monitored exams with real-time proctoring
              </p>
            </div>

            {/* Proctor Card */}
            <div
              className="cursor-pointer group card-premium p-8 transition-all"
              onClick={() => handleRoleSelect('proctor')}
            >
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-lg bg-accent/15 flex items-center justify-center group-hover:bg-accent/25 transition-colors">
                  <Shield className="w-8 h-8 text-accent" />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2 text-center">Proctor</h3>
              <p className="text-sm text-muted-foreground mb-4 text-center">Monitor exams</p>
              <p className="text-sm text-muted-foreground text-center">
                Proctor account for monitoring students and detecting suspicious behavior
              </p>
            </div>

            {/* Admin Card */}
            <div
              className="cursor-pointer group card-premium p-8 transition-all"
              onClick={() => handleRoleSelect('admin')}
            >
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-lg bg-primary/15 flex items-center justify-center group-hover:bg-primary/25 transition-colors">
                  <Settings className="w-8 h-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2 text-center">Admin</h3>
              <p className="text-sm text-muted-foreground mb-4 text-center">System management</p>
              <p className="text-sm text-muted-foreground text-center">
                Administrator account for system configuration and settings management
              </p>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'login' && (
        <div className="w-full max-w-md card-premium p-8">
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-5 h-5 text-primary" />
              <h2 className="text-2xl font-bold text-foreground">ProctorAI Login</h2>
            </div>
            <p className="text-sm text-muted-foreground">
              {selectedRole === 'examinee'
                ? 'Student Login'
                : selectedRole === 'proctor'
                  ? 'Proctor Login'
                  : 'Administrator Login'}
            </p>
          </div>
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-foreground text-sm font-medium">Username</Label>
              <Input
                id="username"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                className="bg-secondary border-primary/15 text-foreground placeholder:text-muted-foreground rounded-lg"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-foreground text-sm font-medium">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                  className="bg-secondary border-primary/15 text-foreground placeholder:text-muted-foreground rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <Button onClick={handleLogin} className="w-full h-11 rounded-lg bg-primary hover:bg-primary/90 font-semibold">
              Sign In
            </Button>

            <Button
              variant="outline"
              onClick={handleBackToRoles}
              className="w-full h-11 rounded-lg border-primary/20 hover:border-primary/30 hover:bg-secondary bg-transparent"
            >
              Back to Role Selection
            </Button>
          </div>
        </div>
      )}

      {currentPage === 'dashboard' && (
        <div className="w-full max-w-2xl space-y-6 px-4">
          {/* Welcome Card */}
          <Card className="border-t-4 border-t-primary">
            <CardHeader>
              <CardTitle>Welcome to ProctorAI</CardTitle>
              <CardDescription>
                {selectedRole === 'examinee'
                  ? 'Student Dashboard'
                  : selectedRole === 'proctor'
                    ? 'Proctor Dashboard'
                    : 'Administrator Dashboard'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>You are logged in as: <strong>{username}</strong></p>
            </CardContent>
          </Card>

          {/* Pre-Exam Verification Card - Only for Examinee */}
          {selectedRole === 'examinee' && (
            <Card className="shadow-md border border-border">
              <CardHeader>
                <CardTitle className="text-lg">Pre-Exam Verification Required</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Before starting the exam, the system must verify your camera, microphone, internet connection, and browser focus to enable AI monitoring.
                </p>

                {/* Checklist */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                    <Video className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-sm font-medium">Camera access required</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                    <Mic className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-sm font-medium">Microphone access required</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                    <Wifi className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-sm font-medium">Stable internet connection</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                    <Monitor className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-sm font-medium">Fullscreen exam mode</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <Button 
                    className="flex-1"
                    onClick={() => {
                      // Navigate to pre-exam-check (will need routing setup)
                      window.location.href = '/pre-exam-check';
                    }}
                  >
                    Start Pre-Exam System Check
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Logout Button - Bottom */}
          <div className="flex justify-center">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => {
                setCurrentPage('role-select');
                setUsername('');
                setPassword('');
              }}
              className="bg-transparent"
            >
              Logout
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
