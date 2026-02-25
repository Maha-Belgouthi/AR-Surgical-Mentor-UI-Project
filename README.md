# AR Surgical Mentor UI

A modern React + Vite web application providing real-time augmented reality guidance and monitoring for surgical procedures. Features interactive mentor annotations, vital sign monitoring, instrument tracking, and procedural guidance.

## Features

### 🔐 Authentication
- Multi-mode login system (Surgeon, Training, Mentor)
- Secure user session management

### 👥 Patient Management
- Patient selection and procedure planning
- Real-time patient information display
- Surgical planning interface with anatomy visualization

### 🏥 Vital Monitoring
- Real-time vital signs tracking:
  - Heart rate
  - Blood pressure
  - Oxygen saturation (SpO2)
  - Respiratory rate
  - Body temperature
- Status indicators (STABLE, ALERT, CRITICAL)

### 🔍 AR Visualization
- **Anatomy Guide**: Interactive 3D organ and vessel visualization
- **Instrument Tracker**: Real-time surgical instrument position tracking
- **Procedure Guide**: Step-by-step surgical guidance
- **Mentor Annotations**: Real-time annotations and alerts from mentors
- **Haptic Feedback**: Tactile feedback for surgical guidance

### 🎯 Multiple View Modes
- **Standard View**: Full surgical interface with all monitoring tools
- **Alert View**: Focused view for critical alerts and warnings
- **Mentor View**: Specialized interface for mentor oversight and guidance

### 🔊 Audio System
- Built-in audio management for alerts and guidance
- Haptic feedback integration

### 📊 Post-Operative Review
- Comprehensive surgical procedure review
- Session playback and analysis

## Tech Stack

- **Frontend Framework**: React 19.2.0
- **Build Tool**: Vite 7.2.2
- **Styling**: Tailwind CSS 4.1.17
- **Audio**: Howler.js 2.2.4
- **Linting**: ESLint 9.39.1
- **Package Manager**: npm

## Project Structure

```
src/
├── components/
│   ├── Auth/           # Login and authentication
│   ├── Common/         # Shared UI components (Button, Modal)
│   ├── Layout/         # Header, Navigation, Toolbar
│   ├── Planning/       # Patient selection and surgical planning
│   ├── Review/         # Post-operative review
│   ├── UI/             # AR visualization components
│   │   ├── ARCalibration.jsx
│   │   ├── AnatomyGuide.jsx
│   │   ├── HapticFeedback.jsx
│   │   ├── InstrumentTracker.jsx
│   │   ├── MentorAnnotations.jsx
│   │   ├── ProcedureGuide.jsx
│   │   └── VitalMonitor.jsx
│   └── Views/          # Page-level views
├── context/            # React Context for global state (ARContext)
├── hooks/              # Custom React hooks
│   ├── useARSimulation.js
│   ├── useAudio.js
│   └── useHaptic.js
├── data/               # Static data
│   ├── patients.js
│   └── surgicalData.js
├── utils/              # Utility functions
│   ├── audioManager.js
│   ├── constants.js
│   └── helpers.js
└── main.jsx            # Application entry point
```

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Maha-Belgouthi/ar-surgical-mentor-ui.git
   cd ar-surgical-mentor-ui
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start the development server with hot module replacement
- `npm run build` - Build the application for production
- `npm run lint` - Run ESLint to check code quality
- `npm run preview` - Preview the production build locally

## Configuration

### Tailwind CSS
Configured via `tailwind.config.js` for custom surgical interface styling

### Vite
Configured via `vite.config.js` with React plugin and Tailwind CSS integration

### ESLint
Configured via `eslint.config.js` with React-specific rules

## Usage

### For Surgeons
1. Login with "Surgeon" mode
2. Select a patient from the list
3. Plan the surgical procedure
4. Calibrate AR system
5. Monitor vital signs during surgery
6. Use mentor annotations for guidance
7. Review procedure post-operation

### For Training
1. Login with "Training" mode
2. Access simulation with pre-configured patient data
3. Practice surgical procedures in safe environment
4. Review performance and techniques

### For Mentors
1. Login with "Mentor" mode
2. Monitor ongoing procedures
3. Provide real-time annotations and guidance
4. Track instrument positioning and vital signs

## Key Components

### ARContext
Global state management for:
- Current surgical phase
- Patient information
- Vital signs
- Instrument tracking
- UI view state
- User mode and permissions

### Custom Hooks
- `useARSimulation`: AR environment simulation and interaction
- `useAudio`: Audio playback and alert management
- `useHaptic`: Haptic feedback control

### Alert System
Real-time alerts for:
- Vital sign anomalies
- Procedure warnings
- Mentor notifications
- System status updates

## Browser Requirements

- Modern browser with WebGL support (for AR visualization)
- Recommended: Chrome/Edge 90+, Firefox 88+, Safari 14+

## Development Notes

- The application simulates AR functionality and vital signs updates every 5 seconds during surgery
- Audio is managed through Howler.js for cross-browser compatibility
- Haptic feedback requires compatible hardware (mobile devices or dedicated haptic controllers)
- All timestamps and procedures use French localization

## License

[Add your license here - e.g., MIT, Apache 2.0, etc.]

## Author

**Maha Belgouthi**

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues, questions, or suggestions, please open an issue on the GitHub repository.

---

**Version**: 0.0.0  
**Last Updated**: February 2026
