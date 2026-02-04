import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Zap } from 'lucide-react'

interface Page {
  id: string
  role: string
  title: string
  description: string
  status: string
  features: string[]
}

const pages: Page[] = [
  {
    id: 'login',
    role: 'All',
    title: 'Login Page',
    description: 'Role-based authentication system with username and password input',
    status: 'Complete',
    features: ['Role Selection', 'Secure Login', 'Password Toggle'],
  },
  {
    id: 'examinee-setup',
    role: 'Examinee',
    title: 'Pre-Exam Setup',
    description: 'System verification and device setup before exam starts',
    status: 'Complete',
    features: ['Webcam Preview', 'Microphone Check', 'System Requirements'],
  },
  {
    id: 'examinee-exam',
    role: 'Examinee',
    title: 'Exam Interface',
    description: 'Full-screen exam with real-time monitoring and risk indicators',
    status: 'Complete',
    features: ['Timer', 'Risk Level Badge', 'Question Navigation'],
  },
  {
    id: 'proctor-dashboard',
    role: 'Proctor',
    title: 'Dashboard',
    description: 'Multi-student monitoring with risk scoring and filtering',
    status: 'Complete',
    features: ['Grid/List View', 'Risk Filtering', 'Search', 'Live Status'],
  },
  {
    id: 'proctor-detail',
    role: 'Proctor',
    title: 'Student Detail View',
    description: 'Detailed monitoring of individual student with event timeline',
    status: 'Complete',
    features: ['Event Timeline', 'Risk Breakdown', 'Video Feed', 'Controls'],
  },
  {
    id: 'reports',
    role: 'Admin/Proctor',
    title: 'Reports',
    description: 'Comprehensive exam reports with filtering and export options',
    status: 'Complete',
    features: ['Status Filtering', 'Search', 'PDF Export', 'Summary Stats'],
  },
  {
    id: 'admin-settings',
    role: 'Admin',
    title: 'Settings',
    description: 'System configuration for monitoring features and data policies',
    status: 'Complete',
    features: ['Feature Toggles', 'Data Retention', 'Alerts', 'Exam Config'],
  },
]

export default function NavigationHub() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-100 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-block">
            <Badge className="bg-primary/10 text-primary border-0">UI Components Showcase</Badge>
          </div>
          <h1 className="text-4xl font-bold text-foreground">ProctorAI System</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Professional AI-powered exam proctoring system with multi-role support for students, proctors, and administrators
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground mb-1">Total Pages</p>
              <p className="text-3xl font-bold text-foreground">{pages.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground mb-1">Roles Supported</p>
              <p className="text-3xl font-bold text-foreground">3</p>
              <p className="text-xs text-muted-foreground mt-1">Examinee, Proctor, Admin</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground mb-1">Features</p>
              <p className="text-3xl font-bold text-foreground">20+</p>
              <p className="text-xs text-muted-foreground mt-1">Monitoring & Management</p>
            </CardContent>
          </Card>
        </div>

        {/* Pages Grid */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">Pages & Components</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {pages.map((page) => (
              <Card
                key={page.id}
                className="hover:shadow-lg hover:border-primary transition-all group cursor-pointer"
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <CardTitle className="text-lg group-hover:text-primary transition-colors">
                        {page.title}
                      </CardTitle>
                      <div className="flex gap-2 mt-2">
                        <Badge variant="outline" className="text-xs">
                          {page.role}
                        </Badge>
                        <Badge className="bg-green-50 text-green-700 border-0">
                          {page.status}
                        </Badge>
                      </div>
                    </div>
                    <Zap className="w-5 h-5 text-yellow-500" />
                  </div>
                  <CardDescription>{page.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {page.features.map((feature) => (
                      <Badge
                        key={feature}
                        variant="outline"
                        className="text-xs bg-slate-50"
                      >
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Architecture Overview */}
        <Card className="bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
          <CardHeader>
            <CardTitle>System Architecture</CardTitle>
            <CardDescription>Component structure and design patterns used</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-foreground mb-3">Design Features</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>✓ Responsive layout with Tailwind CSS</li>
                  <li>✓ Component-based architecture</li>
                  <li>✓ Status-based color coding (green/yellow/orange/red)</li>
                  <li>✓ Real-time monitoring indicators</li>
                  <li>✓ Professional dashboard aesthetic</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-3">UI Components Used</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>✓ Cards with shadows and borders</li>
                  <li>✓ Badges for status indicators</li>
                  <li>✓ Tables for data display</li>
                  <li>✓ Modals and dialogs</li>
                  <li>✓ Input fields and toggles</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Feature Highlights */}
        <Card>
          <CardHeader>
            <CardTitle>Key Features</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="font-semibold text-foreground flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs">1</span>
                  Multi-Role Support
                </h3>
                <p className="text-sm text-muted-foreground">
                  Separate interfaces for examinee, proctor, and administrator roles with role-specific functionality
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold text-foreground flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs">2</span>
                  Real-Time Monitoring
                </h3>
                <p className="text-sm text-muted-foreground">
                  Live dashboard showing student status, risk scores, and alerts with WebRTC video placeholders
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold text-foreground flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs">3</span>
                  Risk Assessment
                </h3>
                <p className="text-sm text-muted-foreground">
                  Dynamic risk scoring with visual indicators (green/yellow/orange/red) based on detected behaviors
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold text-foreground flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs">4</span>
                  Comprehensive Reports
                </h3>
                <p className="text-sm text-muted-foreground">
                  Detailed exam reports with filtering, search, and export capabilities for compliance
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Design System */}
        <Card>
          <CardHeader>
            <CardTitle>Design System</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-foreground mb-3">Color Palette</h3>
                <div className="flex gap-4 flex-wrap">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-lg bg-primary"></div>
                    <span className="text-xs text-muted-foreground">Primary</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-lg bg-green-500"></div>
                    <span className="text-xs text-muted-foreground">Success</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-lg bg-yellow-500"></div>
                    <span className="text-xs text-muted-foreground">Warning</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-lg bg-orange-500"></div>
                    <span className="text-xs text-muted-foreground">Caution</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-lg bg-red-500"></div>
                    <span className="text-xs text-muted-foreground">Critical</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center space-y-4 py-8 border-t border-slate-200">
          <p className="text-muted-foreground">
            All components are UI-only and do not implement backend logic. Ready for API integration.
          </p>
          <Button className="bg-primary hover:bg-primary/90 gap-2">
            Get Started <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
