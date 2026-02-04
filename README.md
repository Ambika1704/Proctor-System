# ProctorAI - AI-Powered Exam Proctoring System

A modern, full-stack exam proctoring platform with AI-powered monitoring, real-time risk assessment, and comprehensive exam management. Built with Next.js 16, React, TypeScript, and Tailwind CSS.

## 🎯 Features

### For Examinees
- **Secure Exam Taking**: Take monitored exams in a secure environment
- **Pre-Exam System Check**: Verify camera, microphone, and system connectivity before starting
- **Real-Time Proctoring**: Live monitoring during exam with risk level indicators
- **Multiple Choice Questions**: Support for multi-question exam formats
- **Timer Management**: Built-in exam timer with visual countdown
- **Answer Tracking**: Save and review answers before submission

### For Proctors
- **Live Student Monitoring**: Real-time dashboard showing all active students
- **Video Monitoring**: Live video feeds from each examinee
- **Risk Assessment**: AI-powered risk level detection (Low, Medium, High, Critical)
- **Search & Filter**: Quick student lookup and status filtering
- **Exam Progress Tracking**: Monitor completion progress for each student

### For Administrators
- **System Configuration**: Control AI monitoring features
  - Facial Recognition
  - Gaze Tracking
  - Object Detection
  - Audio Monitoring
  - Tab Switch Detection
- **Data & Privacy Management**: Configure data retention policies
- **User Management**: Manage system users and access levels
- **Reports & Analytics**: Generate and download exam reports

## 🏗️ Architecture

### Tech Stack
- **Frontend**: Next.js 16, React 19.2, TypeScript 5
- **Styling**: Tailwind CSS 4, shadcn/ui components
- **UI Components**: Radix UI, Lucide React icons
- **Forms**: React Hook Form, Zod validation
- **Additional**: recharts for analytics, date-fns for date handling

### Project Structure
```
/app
├── page.tsx                    # Role selection & login
├── exam/
│   └── page.tsx               # Exam interface for examinees
├── pre-exam-check/
│   └── page.tsx               # System verification before exam
├── proctor/
│   └── dashboard/
│       └── page.tsx           # Proctor monitoring dashboard
└── admin/
    └── dashboard/
        └── page.tsx           # Admin configuration panel

/components
├── ui/                        # shadcn/ui components
└── navigation-hub.tsx         # Navigation component

/lib
├── utils.ts                   # Utility functions
└── cn()                       # Class name utility
```

## 🎨 Design System

### Color Palette (Dark AI Theme)
- **Background**: #0F172A (deep navy)
- **Cards**: #1E293B with teal accents
- **Primary**: #14B8A6 (teal)
- **Accent**: #8B5CF6 (violet)
- **Text**: #E2E8F0 (light gray-blue)
- **Status Colors**:
  - Success: #22C55E (green)
  - Warning: #F59E0B (amber)
  - Danger: #EF4444 (red)

### Component Features
- Premium card styling with gradient headers
- Smooth transitions and hover effects
- High contrast toggles and buttons
- Responsive grid layouts

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>

# Install dependencies
npm install

# Run development server
npm run dev
```

The application will be available at `http://localhost:3000`

### Build for Production
```bash
npm run build
npm start
```

## 🔐 User Roles & Authentication

### Examinee
- Takes proctored exams
- Access through main login
- Requires system verification before exam start

### Proctor
- Monitors multiple students in real-time
- Access through proctor login
- Manages risk assessment and suspicious behavior

### Admin
- Configures system settings
- Manages monitoring features
- Handles data retention and privacy policies
- Oversees user management

## 📋 Exam Features

### Pre-Exam System Check
Verifies critical components before exam start:
- Camera accessibility and functionality
- Microphone availability
- Network connectivity
- System permissions

### During Exam
- Real-time question display
- Multiple-choice format with single selection
- Built-in countdown timer
- Current question indicator
- Progress bar visualization
- Risk level monitoring badge

### Monitoring Dashboard (Proctor)
- Grid view of all active students
- Video preview for each examinee
- Risk level indicators with color coding
- Exam progress percentage
- Quick search functionality
- Student detail view with full monitoring

## ⚙️ Admin Configuration

### AI Monitoring Controls
Toggle switches to enable/disable:
- **Facial Recognition**: Monitor student face and attention
- **Gaze Tracking**: Track eye movement and focus
- **Object Detection**: Detect unauthorized objects
- **Audio Monitoring**: Monitor ambient sound levels
- **Tab Switch Detection**: Flag when students switch tabs

### Data Management
- Configure video retention period (7-180 days)
- Configure log retention period (30-180 days)
- Clear old data option
- Privacy policy configuration

### User Management
- View all system users
- Filter by role and status
- Edit user access levels
- Role types: Admin, Proctor, Examinee

## 🎓 Sample Exam Questions

The system includes 5 sample exam questions covering various subjects:
1. Geography: European capitals
2. Science: Planetary knowledge
3. Literature: Classic authors
4. Geography: Oceanic facts
5. History: World War II

Exam duration: 10 minutes (customizable)

## 🛠️ Configuration

### Environment Variables
Create a `.env.local` file in the project root:
```env
# Add any required API keys or configuration variables
```

### Customization
- Modify exam questions in `/app/exam/page.tsx`
- Adjust exam duration in `EXAM_DURATION` constant
- Customize color theme in `/app/globals.css`
- Update user roles and permissions as needed

## 🚨 Risk Assessment Levels

- **Low**: Normal exam behavior
- **Medium**: Minor suspicious activity detected
- **High**: Multiple suspicious indicators
- **Critical**: Severe violation of exam integrity

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Desktop (1920px and up)
- Tablet (768px - 1024px)
- Mobile (320px - 767px)

## 🔗 Navigation Flow

```
Home (Role Selection)
├── Examinee
│   ├── Login
│   ├── Pre-Exam Check
│   └── Exam Interface
├── Proctor
│   ├── Login
│   └── Monitoring Dashboard
└── Admin
    ├── Login
    └── Configuration Dashboard
```

## 📊 API Integration Ready

The frontend is structured to easily integrate with backend APIs for:
- User authentication and session management
- Exam data persistence
- Real-time proctoring feeds
- Risk assessment algorithms
- Report generation

## 🎯 Future Enhancements

- Backend API integration
- Real-time WebSocket support for live monitoring
- AI-powered risk detection algorithms
- Advanced analytics and reporting
- Export functionality for reports
- Multi-language support

## 📄 License

This project is part of the ProctorAI exam proctoring system.

## 📞 Support

For issues, questions, or feature requests, please contact the development team or open an issue in the repository.

---

**Version**: 0.1.0  
**Last Updated**: 2026
