# CoalMine Pro - Coal Mine Productivity and Safety Management 🏭

A comprehensive React Native app built with Expo SDK 54 for Coal Mine Productivity and Safety Management, designed to achieve India's target of 1.5 Bt coal production by 2030 while ensuring DGMS compliance.

## 🎯 Features

### Core Functionality
- **Digital Shift Handover Logs** - Replace paper logs with digital, DGMS-compliant statutory & non-statutory logs
- **Digital Safety Management Plan (SMP)** - Digitize hazard identification, risk monitoring, and responsibility assignment
- **Real-time Dashboard** - Monitor coal production, safety metrics, and operational status
- **Comprehensive Reports** - Generate PDF reports for compliance and analysis
- **Multi-Role User Management** - Role-based access for supervisors, operators, miners, and third parties

### 🚨 New Safety Features
- **Emergency SOS System** - Immediate emergency alerts with countdown timer and automatic notifications
- **Real-time Location Tracking** - GPS tracking for miners with emergency exit route guidance
- **Third-Party Incident Reporting** - External incident reporting system for witnesses and contractors
- **Miner Safety Dashboard** - Personal safety status, working hours tracking, and safety checklists
- **Emergency Contact System** - Quick access to emergency contacts and services
- **Safety Compliance Monitoring** - Pre-shift safety checklists and equipment verification

### Key Screens

#### Supervisor/Operator Interface
1. **Onboarding** (3 screens) - Introduce handovers, safety, and productivity features
2. **Authentication** - Secure login/signup for supervisors, operators, miners, and third parties
3. **Dashboard** - Real-time metrics, quick actions, and recent activities
4. **Shift Logs** - Digital shift handover cards with task tracking and hazard reporting
5. **Safety Management** - Hazard tracking, compliance monitoring, and safety training
6. **Reports** - Generate and manage DGMS-compliant reports
7. **Profile** - User settings, certifications, and ERP integration

#### Miner Interface
1. **Miner Dashboard** - Personal safety status, working hours, and emergency SOS
2. **Location Tracking** - Real-time location monitoring with emergency exit routes
3. **SOS Emergency** - Dedicated emergency alert system with countdown and emergency contacts
4. **Safety Center** - Pre-shift checklists, safety tips, and incident reporting
5. **Miner Profile** - Personal information, safety statistics, and emergency contacts

#### Third Party Interface
1. **Incident Reporting** - Comprehensive incident reporting system for external witnesses

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- Expo CLI (`npm install -g @expo/cli`)
- iOS Simulator (for iOS development)
- Android Studio/Emulator (for Android development)

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npx expo start
   ```

3. **Run on different platforms**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Press `w` for web browser
   - Scan QR code with Expo Go app on your device

## 📱 App Flow

```
App Launch → Onboarding (3 screens) → Authentication → Role-Based Interface

Supervisor/Operator:                    Miner:                           Third Party:
├── Dashboard                          ├── Miner Dashboard              └── Incident Report
├── Shift Logs                         ├── Location Tracking               (Direct Access)
├── Safety Management                  ├── SOS Emergency
├── Reports                            ├── Safety Center
└── Profile                            └── Miner Profile
```

## 🛠 Technical Stack

- **Framework**: React Native with Expo SDK 54
- **Navigation**: Expo Router (file-based routing)
- **UI Components**: React Native + Expo Vector Icons
- **State Management**: React Hooks
- **Styling**: StyleSheet API with responsive design
- **Platform Support**: iOS, Android, and Web

## 🏗 Project Structure

```
app/
├── (tabs)/                 # Supervisor/Operator navigation
│   ├── index.tsx          # Dashboard screen
│   ├── shift-logs.tsx     # Shift logs management
│   ├── safety.tsx         # Safety management
│   ├── reports.tsx        # Reports generation
│   └── profile.tsx        # User profile & settings
├── (miner-tabs)/          # Miner-specific navigation
│   ├── index.tsx          # Miner dashboard
│   ├── location.tsx       # Location tracking
│   ├── sos.tsx           # Emergency SOS system
│   ├── safety.tsx        # Miner safety center
│   └── profile.tsx       # Miner profile
├── auth.tsx               # Multi-role authentication
├── onboarding.tsx         # Onboarding flow
├── incident-report.tsx    # Third-party incident reporting
├── _layout.tsx           # Root navigation layout
└── index.tsx             # App entry point

components/
└── ShiftLogCard.tsx      # Reusable shift log component
```

## 🎨 Design System

### Color Palette
- **Primary Orange**: `#FF6B35` - Action buttons, active states
- **Safety Green**: `#27AE60` - Success states, safety indicators
- **Warning Red**: `#E74C3C` - Hazards, critical alerts
- **Info Blue**: `#3498DB` - Information, progress indicators
- **Text Dark**: `#2C3E50` - Primary text
- **Text Light**: `#7F8C8D` - Secondary text

### Typography
- **Headers**: Bold, 24-28px
- **Body Text**: Regular, 14-16px
- **Captions**: Light, 12-14px

## 📊 Key Components

### ShiftLogCard
A comprehensive reusable component for displaying shift information including:
- Shift timing and supervisor details
- Task progress tracking
- Coal production metrics
- Hazard reporting status
- Equipment usage tracking

### Safety Management
- Hazard identification and tracking
- DGMS compliance monitoring
- Safety training modules
- Incident reporting system

### Reports Generation
- Daily shift reports
- Safety compliance reports
- Production summaries
- DGMS audit reports

## 🔒 Security & Compliance

- **DGMS Compliance**: All features designed to meet Directorate General of Mines Safety regulations
- **Role-based Access**: Secure authentication with supervisor/operator roles
- **Data Encryption**: Secure storage of sensitive mining data
- **Audit Trail**: Complete logging of all safety and operational activities

## 🎯 Goals Achieved

1. **Safety First** - Zero tolerance for hazards with comprehensive tracking
2. **Improved Productivity** - Reduced shift transition delays
3. **Accountability** - Complete audit trail and responsibility assignment
4. **Compliance** - Full DGMS regulatory compliance
5. **ERP Integration** - Ready for enterprise system integration

## 📈 Future Enhancements

- Real-time IoT sensor integration
- AI-powered hazard prediction
- Advanced analytics and reporting
- Multi-language support
- Offline capability with sync

## 🤝 Contributing

This app is designed for coal mining operations and can be extended for other mining industries. Contributions for additional safety features and compliance modules are welcome.

## 📄 License

Built for Smart India Hackathon 2024 - Coal Mine Productivity and Safety Management

---

**Built with ❤️ for India's Mining Industry**
*Ensuring Safety, Boosting Productivity, Achieving 1.5 Bt Coal Production by 2030*
