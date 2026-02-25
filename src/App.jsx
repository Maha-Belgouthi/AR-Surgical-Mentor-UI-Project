import React, { useState, useEffect } from 'react'
import { ARProvider, useAR } from './context/ARContext'

// Import des composants
import LoginScreen from './components/Auth/LoginScreen'
import PatientSelection from './components/Planning/PatientSelection'
import SurgicalPlanning from './components/Planning/SurgicalPlanning'
import ARCalibration from './components/UI/ARCalibration'
import PostOpReview from './components/Review/PostOpReview'

import StandardView from './components/Views/StandardView'
import AlertView from './components/Views/AlertView'
import MentorView from './components/Views/MentorView'

import AlertSystem from './components/UI/AlertSystem'
import Header from './components/Layout/Header'
import Navigation from './components/Layout/Navigation'
import Toolbar from './components/Layout/Toolbar'
import InstrumentTracker from './components/UI/InstrumentTracker'
import ProcedureGuide from './components/UI/ProcedureGuide'
import VitalMonitor from './components/UI/VitalMonitor'

function AppContent() {
  const { state, setPhase, setView, setUserMode, setPatient, simulateVitalsUpdate } = useAR();
  const [showPhaseNavigator, setShowPhaseNavigator] = useState(false);

  // Simulation des mises à jour des signes vitaux
  useEffect(() => {
    if (state.currentPhase === 'surgery') {
      const interval = setInterval(() => {
        simulateVitalsUpdate();
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [state.currentPhase, simulateVitalsUpdate]);

  const handleLogin = (mode) => {
    setUserMode(mode);
    
    switch (mode) {
      case 'surgeon':
        setPhase('patient-select');
        break;
      case 'training':
        setPhase('surgery');
        setView('standard');
        // Configurer les données de formation
        setPatient({
          name: 'Patient Simulation',
          procedure: 'Cholécystectomie (Formation)',
          isTraining: true
        });
        break;
      case 'telementor':
        setPhase('surgery');
        setView('mentor');
        break;
      default:
        setPhase('patient-select');
    }
  };

  const handlePatientSelect = (patient) => {
    setPatient(patient);
    setPhase('planning');
  };

  const handlePlanningComplete = () => {
    setPhase('calibration');
  };

  const handleCalibrationComplete = () => {
    setPhase('surgery');
    setView('standard');
  };

  const handleSurgeryComplete = () => {
    setPhase('review');
  };

  const renderPhase = () => {
    switch (state.currentPhase) {
      case 'login':
        return <LoginScreen onLogin={handleLogin} />;
      
      case 'patient-select':
        return <PatientSelection onPatientSelect={handlePatientSelect} />;
      
      case 'planning':
        return <SurgicalPlanning onPlanningComplete={handlePlanningComplete} />;
      
      case 'calibration':
        return <ARCalibration onCalibrationComplete={handleCalibrationComplete} />;
      
      case 'surgery':
        return renderSurgicalView();
      
      case 'review':
        return <PostOpReview onComplete={() => setPhase('login')} />;
      
      default:
        return <LoginScreen onLogin={handleLogin} />;
    }
  };

  const renderSurgicalView = () => {
    switch (state.currentView) {
      case 'standard':
        return (
          <StandardView 
            onSurgeryComplete={handleSurgeryComplete} 
            isTrainingMode={state.userMode === 'training'}
          />
        );
      case 'alert':
        return <AlertView />;
      case 'mentor':
        return <MentorView isTeleMentorMode={state.userMode === 'telementor'} />;
      default:
        return (
          <StandardView 
            onSurgeryComplete={handleSurgeryComplete} 
            isTrainingMode={state.userMode === 'training'}
          />
        );
    }
  };

  const PhaseNavigator = () => (
    <div className="absolute top-20 left-4 z-50 bg-gray-800 border border-blue-500 rounded-lg p-4 min-w-64 backdrop-blur-md">
      <div className="text-white font-semibold mb-3 flex justify-between items-center">
        <span>🚀 Navigation Phases</span>
        <button 
          onClick={() => setShowPhaseNavigator(false)}
          className="text-white/70 hover:text-white text-lg"
        >
          ✕
        </button>
      </div>
      
      <div className="space-y-2">
        {[
          { phase: 'login', label: '🔐 Écran de Connexion' },
          { phase: 'patient-select', label: '👨‍⚕️ Sélection Patient', condition: state.userMode === 'surgeon' },
          { phase: 'planning', label: '📐 Planification Chirurgicale', condition: state.userMode === 'surgeon' },
          { phase: 'calibration', label: '🎯 Calibration RA', condition: state.userMode === 'surgeon' },
          { phase: 'surgery', label: '🏥 Interface Chirurgie', view: 'standard' },
          { phase: 'surgery', label: '👨‍⚕️ Interface Mentor', view: 'mentor' },
          { phase: 'review', label: '📊 Revue Post-Operatoire' }
        ].map((item, index) => {
          if (item.condition === false) return null;
          
          const isActive = item.view 
            ? state.currentPhase === item.phase && state.currentView === item.view
            : state.currentPhase === item.phase;
          
          return (
            <button 
              key={index}
              onClick={() => {
                setPhase(item.phase);
                if (item.view) setView(item.view);
                setShowPhaseNavigator(false);
              }}
              className={`block w-full text-left px-3 py-2 rounded transition-colors text-sm ${
                isActive 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-white/10 text-white/80 hover:bg-white/20'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="w-screen h-screen bg-black relative overflow-hidden">
      {/* Bouton de navigation globale */}
      {state.currentPhase !== 'login' && (
        <button
          onClick={() => setShowPhaseNavigator(!showPhaseNavigator)}
          className="absolute top-4 left-4 z-50 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors flex items-center space-x-2"
        >
          <span>🌐</span>
          <span>Navigation</span>
        </button>
      )}

      {/* Navigateur de phases */}
      {showPhaseNavigator && <PhaseNavigator />}

      {/* UI chirurgicale pendant la phase chirurgie */}
      {state.currentPhase === 'surgery' && (
        <>
          <Header />
          <AlertSystem />
          <InstrumentTracker />
          <ProcedureGuide />
          <VitalMonitor />
          <Navigation />
          <Toolbar />
        </>
      )}
      
      {/* Contenu principal */}
      <div className={`absolute inset-0 ${state.currentPhase === 'surgery' ? 'pt-16 pb-24' : ''}`}>
        {renderPhase()}
      </div>
    </div>
  );
}

function App() {
  return (
    <ARProvider>
      <AppContent />
    </ARProvider>
  );
}

export default App;