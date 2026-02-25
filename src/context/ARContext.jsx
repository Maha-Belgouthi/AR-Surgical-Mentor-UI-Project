import React, { createContext, useContext, useReducer, useCallback, useEffect } from 'react';

const ARContext = createContext();

const initialState = {
  // Navigation et modes
  currentPhase: 'login',
  currentView: 'standard',
  userMode: null,
  
  // Patient et procédure
  patientInfo: {
    name: 'Jean Dupont',
    age: 45,
    procedure: 'Cholécystectomie Laparoscopique',
    battery: 87,
    time: '01:24:16'
  },
  
  // Signes vitaux
  vitalSigns: {
    heartRate: 72,
    bloodPressure: '122/74',
    spO2: 98,
    respRate: 16,
    temp: 36.6,
    status: 'STABLE'
  },
  
  // Instruments
  instruments: {
    scalpel: { status: 'ACTIVE', location: 'Field A', inUse: true },
    forceps: { status: 'READY', location: 'Tray B', inUse: false }
  },
  
  // Système d'alerte
  alerts: {
    active: false,
    type: '',
    message: '',
    distance: null,
    zone: ''
  },
  
  // Connexion mentor - AMÉLIORÉ
  mentor: {
    connected: false,
    name: '',
    annotations: [],
    sessionTime: '00:00:00',
    isTeleMentor: false
  },
  
  // Procédure en cours
  procedure: {
    startTime: new Date(),
    duration: '00:00:00',
    currentStep: 1,
    totalSteps: 6
  }
};

function arReducer(state, action) {
  switch (action.type) {
    case 'SET_PHASE':
      return { ...state, currentPhase: action.payload };
    
    case 'SET_VIEW':
      return { ...state, currentView: action.payload };
    
    case 'SET_USER_MODE':
      return { 
        ...state, 
        userMode: action.payload,
        mentor: {
          ...state.mentor,
          isTeleMentor: action.payload === 'telementor'
        }
      };
    
    case 'SET_PATIENT':
      return { ...state, patientInfo: { ...state.patientInfo, ...action.payload } };
    
    case 'UPDATE_VITALS':
      return { 
        ...state, 
        vitalSigns: { ...state.vitalSigns, ...action.payload }
      };
    
    case 'TRIGGER_ALERT':
      return { 
        ...state, 
        alerts: { ...action.payload, active: true },
        currentView: 'alert'
      };
    
    case 'CLEAR_ALERT':
      return { 
        ...state, 
        alerts: { ...initialState.alerts },
        currentView: state.mentor.connected ? 'mentor' : 'standard'
      };
    
    case 'CONNECT_MENTOR':
      const mentorName = action.payload?.name || 'Dr. Expert Chirurgical';
      return { 
        ...state, 
        mentor: { 
          connected: true,
          name: mentorName,
          sessionTime: '00:00:00',
          isTeleMentor: state.userMode === 'telementor',
          annotations: [
            {
              id: 1,
              text: 'Inciser ici - Ligne de sécurité',
              position: { x: 45, y: 35 }
            },
            {
              id: 2,
              text: 'Attention: Artère à proximité',
              position: { x: 50, y: 32 }
            },
            {
              id: 3,
              text: 'Zone cible - Vésicule biliaire',
              position: { x: 47, y: 38 }
            }
          ]
        },
        currentView: 'mentor'
      };
    
    case 'DISCONNECT_MENTOR':
      return { 
        ...state, 
        mentor: { ...initialState.mentor },
        currentView: 'standard'
      };
    
    case 'ADD_MENTOR_ANNOTATION':
      return {
        ...state,
        mentor: {
          ...state.mentor,
          annotations: [...state.mentor.annotations, action.payload]
        }
      };
    
    case 'UPDATE_INSTRUMENT':
      return {
        ...state,
        instruments: {
          ...state.instruments,
          [action.payload.instrument]: {
            ...state.instruments[action.payload.instrument],
            ...action.payload.status
          }
        }
      };
    
    case 'UPDATE_PROCEDURE_STEP':
      return {
        ...state,
        procedure: {
          ...state.procedure,
          currentStep: action.payload
        }
      };
    
    case 'SIMULATE_VITALS_UPDATE':
      // Simulation de variations réalistes des signes vitaux
      const variation = (Math.random() - 0.5) * 4;
      return {
        ...state,
        vitalSigns: {
          ...state.vitalSigns,
          heartRate: Math.max(60, Math.min(120, state.vitalSigns.heartRate + variation)),
          spO2: Math.max(95, Math.min(100, state.vitalSigns.spO2 + (Math.random() - 0.5))),
          respRate: Math.max(12, Math.min(22, state.vitalSigns.respRate + (Math.random() - 0.5)))
        }
      };
    
    case 'UPDATE_MENTOR_SESSION_TIME':
      return {
        ...state,
        mentor: {
          ...state.mentor,
          sessionTime: action.payload
        }
      };
    
    default:
      return state;
  }
}

export const ARProvider = ({ children }) => {
  const [state, dispatch] = useReducer(arReducer, initialState);

  // Timer pour la session mentor
  useEffect(() => {
    let interval;
    if (state.mentor.connected) {
      let seconds = 0;
      interval = setInterval(() => {
        seconds++;
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        const sessionTime = `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
        dispatch({ type: 'UPDATE_MENTOR_SESSION_TIME', payload: sessionTime });
      }, 1000);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [state.mentor.connected]);

  // Actions
  const setPhase = useCallback((phase) => {
    dispatch({ type: 'SET_PHASE', payload: phase });
  }, []);

  const setView = useCallback((view) => {
    dispatch({ type: 'SET_VIEW', payload: view });
  }, []);

  const setUserMode = useCallback((mode) => {
    dispatch({ type: 'SET_USER_MODE', payload: mode });
  }, []);

  const setPatient = useCallback((patient) => {
    dispatch({ type: 'SET_PATIENT', payload: patient });
  }, []);

  const updateVitals = useCallback((vitals) => {
    dispatch({ type: 'UPDATE_VITALS', payload: vitals });
  }, []);

  const triggerAlert = useCallback((alertData) => {
    dispatch({ type: 'TRIGGER_ALERT', payload: alertData });
  }, []);

  const clearAlert = useCallback(() => {
    dispatch({ type: 'CLEAR_ALERT' });
  }, []);

  const connectMentor = useCallback((mentorData) => {
    dispatch({ type: 'CONNECT_MENTOR', payload: mentorData });
  }, []);

  const disconnectMentor = useCallback(() => {
    dispatch({ type: 'DISCONNECT_MENTOR' });
  }, []);

  const addMentorAnnotation = useCallback((annotation) => {
    dispatch({ type: 'ADD_MENTOR_ANNOTATION', payload: annotation });
  }, []);

  const updateInstrument = useCallback((instrument, status) => {
    dispatch({ type: 'UPDATE_INSTRUMENT', payload: { instrument, status } });
  }, []);

  const updateProcedureStep = useCallback((step) => {
    dispatch({ type: 'UPDATE_PROCEDURE_STEP', payload: step });
  }, []);

  const simulateVitalsUpdate = useCallback(() => {
    dispatch({ type: 'SIMULATE_VITALS_UPDATE' });
  }, []);

  const value = {
    // State
    state,
    
    // Navigation
    setPhase,
    setView,
    setUserMode,
    
    // Patient
    setPatient,
    
    // Monitoring
    updateVitals,
    simulateVitalsUpdate,
    
    // Alertes
    triggerAlert,
    clearAlert,
    
    // Mentor - AMÉLIORÉ
    connectMentor,
    disconnectMentor,
    addMentorAnnotation,
    
    // Instruments
    updateInstrument,
    
    // Procédure
    updateProcedureStep
  };

  return (
    <ARContext.Provider value={value}>
      {children}
    </ARContext.Provider>
  );
};

export const useAR = () => {
  const context = useContext(ARContext);
  if (!context) {
    throw new Error('useAR must be used within an ARProvider');
  }
  return context;
};