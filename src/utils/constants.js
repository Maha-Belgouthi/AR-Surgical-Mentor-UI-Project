// Constantes de l'application
export const APP_CONSTANTS = {
  VIEWS: {
    STANDARD: 'standard',
    ALERT: 'alert',
    MENTOR: 'mentor',
    SETTINGS: 'settings'
  },
  
  ALERT_LEVELS: {
    DANGER: 'danger',
    WARNING: 'warning',
    INFO: 'info',
    SUCCESS: 'success'
  },
  
  HAPTIC_INTENSITY: {
    LOW: 'low',
    MEDIUM: 'medium',
    HIGH: 'high',
    DANGER: 'danger'
  },
  
  ANATOMY_TYPES: {
    ORGAN: 'organ',
    VESSEL: 'vessel',
    NERVE: 'nerve',
    BONE: 'bone'
  },
  
  PROCEDURE_STATUS: {
    NOT_STARTED: 'not_started',
    IN_PROGRESS: 'in_progress',
    PAUSED: 'paused',
    COMPLETED: 'completed'
  }
}

// Configuration des couleurs
export const COLOR_SCHEME = {
  medical: {
    primary: '#1e40af',
    secondary: '#3b82f6',
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#dc2626',
    background: '#0f172a',
    text: '#ffffff'
  },
  
  anatomy: {
    organ: '#10b981',      // Vert
    vessel: '#ef4444',     // Rouge
    nerve: '#8b5cf6',      // Violet
    bone: '#f59e0b',       // Orange
    muscle: '#ec4899'      // Rose
  }
}

// Seuils et limites
export const THRESHOLDS = {
  DISTANCE: {
    CRITICAL: 1.0,    // mm
    WARNING: 3.0,     // mm
    SAFE: 5.0         // mm
  },
  
  VITAL_SIGNS: {
    HEART_RATE: { min: 60, max: 100 },
    TEMPERATURE: { min: 36.0, max: 37.5 },
    RESPIRATORY_RATE: { min: 12, max: 20 }
  },
  
  PERFORMANCE: {
    FPS_TARGET: 60,
    LATENCY_MAX: 100, // ms
    MEMORY_WARNING: 0.8 // 80%
  }
}

// Messages et textes
export const MESSAGES = {
  ALERTS: {
    PROXIMITY_WARNING: 'Attention: Approche d\'une zone à risque',
    CRITICAL_PROXIMITY: 'DANGER: Trop proche d\'une structure vitale',
    VITAL_SIGN_ALERT: 'Alerte: Signe vital anormal détecté',
    TOOL_SAFETY: 'Sécurité: Vérification de l\'outil recommandée'
  },
  
  MENTOR: {
    CONNECTING: 'Connexion au mentor en cours...',
    CONNECTED: 'Connecté au Dr. {name}',
    DISCONNECTED: 'Déconnecté du mentor',
    WAITING_RESPONSE: 'En attente de réponse du mentor...'
  },
  
  SYSTEM: {
    CALIBRATING: 'Calibration du système en cours...',
    READY: 'Système prêt pour la procédure',
    ERROR: 'Erreur système détectée',
    RECONNECTING: 'Tentative de reconnexion...'
  }
}

// Configuration audio
export const AUDIO_CONFIG = {
  VOLUME: {
    MASTER: 0.8,
    ALERTS: 0.7,
    FEEDBACK: 0.5,
    MENTOR: 0.9
  },
  
  SOUNDS: {
    ALERT: '/assets/sounds/alert.mp3',
    CONFIRMATION: '/assets/sounds/confirmation.mp3',
    HAPTIC: '/assets/sounds/haptic.mp3',
    MENTOR: '/assets/sounds/mentor-connect.mp3',
    SUCCESS: '/assets/sounds/success.mp3'
  }
}