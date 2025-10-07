# AquaGuard 2.0 - AI-Powered Heavy Metal Pollution Analyzer

A futuristic, fully responsive web application for monitoring and analyzing water quality across India using AI-powered predictions and community vigilance.

## Features

### 1. Home Page
- Animated hero section with floating icons
- Three main action buttons leading to core features
- Feature cards showcasing platform capabilities
- Smooth scroll animations and micro-interactions

### 2. Water Sample Analysis
- **Dual Input Mode**: Manual form entry or CSV/Excel upload
- **HMPI Calculator**: Automatically calculates Heavy Metal Pollution Index
  - Formula: `HMPI = (Σ metal concentrations ÷ 5) × 10`
- **Animated Results**: Counter animation, color-coded risk badges
- **AI Tips**: Random recommendations for water treatment
- **Predictive Forecasting**: 12-month HMPI trend projection with visualizations

### 3. Smart Pollution Map
- **Real India Map**: Accurate SVG representation of India's geographical boundaries including mainland, Gujarat peninsula, Tamil Nadu tip, Northeast states, Andaman & Nicobar Islands, and Lakshadweep Islands
- **15 Major Cities**: Delhi, Mumbai, Kolkata, Chennai, Bangalore, Hyderabad, Ahmedabad, Pune, Jaipur, Lucknow, Surat, Bhopal, Kochi, Patna, Visakhapatnam
- **Accurate Coordinates**: Real latitude/longitude for each city with precise map positioning
- **2D/3D Toggle**: Switch between standard and AR/VR visualization modes
- **Risk Categories**:
  - 🟢 Safe (HMPI < 50)
  - 🟡 Moderate (50-100)
  - 🔴 Unsafe (> 100)
- **Detailed Pop-ups**: Metal breakdown, HMPI values, GPS coordinates, mini charts
- **Pulse Animation**: Living markers with continuous pulse effects in 2D mode
- **3D Towers**: Height-based visualization in AR/VR mode showing pollution severity
- **AI Analysis**: Location-specific recommendations

### 4. Predictive Risk Dashboard
- **12-Month Forecast**: Line chart showing predicted HMPI trends
- **Metal Comparison**: Bar chart comparing current vs safe vs limit levels
- **AI Source Triangulation**:
  - Select nearby industrial sources
  - Visual triangulation with animated connecting lines
  - 80% confidence pollution source identification
- **Real-time Insights**: AI-generated recommendations

### 5. Community Vigilance Portal
- **Report Submission**: Form for water quality complaints
- **Photo Upload**: Mock image upload for evidence
- **City Leaderboard**: Rankings based on reports and resolution rates
- **Animated Toast**: Success confirmation with check icon
- **Progress Bars**: Visual representation of city performance

### 6. Personalized Alerts
- **Multi-channel Setup**: Email and SMS alert configuration
- **Toggle Options**: Enable/disable notification methods
- **Confirmation Screen**: Detailed breakdown of activated alerts
- **What to Expect**: List of alert types and frequencies

### 7. About Page
- Ministry of Jal Shakti alignment
- Platform vision and mission
- Impact statistics with animated counters
- Core capabilities breakdown
- "How It Works" step-by-step guide

## Technology Stack

- **React 18** with TypeScript
- **Vite** for blazing-fast builds
- **Tailwind CSS** for utility-first styling
- **Framer Motion** for smooth animations
- **Recharts** for data visualizations
- **React Icons** (fa & fa6) for icons
- **React Router DOM** for navigation

## Design Features

- Glassmorphism effects with backdrop blur
- Gradient themes (blue-green water aesthetic)
- Glow effects on interactive elements
- Smooth micro-interactions and hover states
- Fully responsive (mobile-first approach)
- Custom animations (wave, float)
- 2xl rounded corners throughout

## Data Simulation

All data is simulated on the frontend:
- HMPI calculated dynamically from user inputs using the formula: `(Σ metal concentrations ÷ 5) × 10`
- Risk forecasts use random variations (±10-20%)
- Real Indian cities with accurate GPS coordinates (latitude/longitude)
- Map uses actual SVG path representation of India's geography
- Community reports stored in React state only
- Alerts show confirmation without backend

## Running the Project

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Key Interactions

1. **Analyze Page**: Enter metal concentrations → Calculate HMPI → View animated results → Generate forecast
2. **Map Page**: Click markers → View location details → Toggle 2D/3D modes
3. **Dashboard**: Select industry → Run triangulation → View AI analysis
4. **Community**: Fill form → Submit report → See success toast
5. **Alerts**: Enable channels → Activate alerts → View confirmation

## Color Scheme

- Primary: Cyan (#06B6D4)
- Secondary: Teal (#14B8A6)
- Accent: Purple & Pink gradients
- Safe: Green (#22C55E)
- Moderate: Yellow (#EAB308)
- Unsafe: Red (#EF4444)
- Background: Dark slate with blue-teal gradient

## Future Enhancements

- Backend integration with Supabase
- Real-time data from IoT sensors
- Machine learning model integration
- Advanced AR/VR map visualization
- Push notifications for mobile
- Multi-language support
