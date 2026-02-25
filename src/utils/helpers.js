import { THRESHOLDS, COLOR_SCHEME } from './constants'

// Helpers pour la gestion des distances
export const calculateDistance = (point1, point2) => {
  const dx = point2.x - point1.x
  const dy = point2.y - point1.y
  return Math.sqrt(dx * dx + dy * dy)
}

export const getDistanceColor = (distance) => {
  if (distance <= THRESHOLDS.DISTANCE.CRITICAL) {
    return COLOR_SCHEME.medical.danger
  } else if (distance <= THRESHOLDS.DISTANCE.WARNING) {
    return COLOR_SCHEME.medical.warning
  } else {
    return COLOR_SCHEME.medical.success
  }
}

export const getDistanceLevel = (distance) => {
  if (distance <= THRESHOLDS.DISTANCE.CRITICAL) {
    return 'critical'
  } else if (distance <= THRESHOLDS.DISTANCE.WARNING) {
    return 'warning'
  } else {
    return 'safe'
  }
}

// Helpers pour les signes vitaux
export const checkVitalSigns = (vitals) => {
  const alerts = []
  
  if (vitals.heartRate < THRESHOLDS.VITAL_SIGNS.HEART_RATE.min || 
      vitals.heartRate > THRESHOLDS.VITAL_SIGNS.HEART_RATE.max) {
    alerts.push({
      type: 'warning',
      message: `Fréquence cardiaque anormale: ${vitals.heartRate} BPM`,
      parameter: 'heartRate'
    })
  }
  
  if (vitals.temperature < THRESHOLDS.VITAL_SIGNS.TEMPERATURE.min || 
      vitals.temperature > THRESHOLDS.VITAL_SIGNS.TEMPERATURE.max) {
    alerts.push({
      type: 'warning',
      message: `Température anormale: ${vitals.temperature}°C`,
      parameter: 'temperature'
    })
  }
  
  if (vitals.respiratoryRate < THRESHOLDS.VITAL_SIGNS.RESPIRATORY_RATE.min || 
      vitals.respiratoryRate > THRESHOLDS.VITAL_SIGNS.RESPIRATORY_RATE.max) {
    alerts.push({
      type: 'warning',
      message: `Fréquence respiratoire anormale: ${vitals.respiratoryRate} RPM`,
      parameter: 'respiratoryRate'
    })
  }
  
  return alerts
}

// Helpers pour l'animation et les transitions
export const debounce = (func, wait) => {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

export const throttle = (func, limit) => {
  let inThrottle
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args)
      inThrottle = true
      setTimeout(() => inThrottle = false, limit)
    }
  }
}

// Helpers pour la gestion du temps
export const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
}

export const calculateTimeRemaining = (startTime, duration) => {
  const elapsed = Date.now() - startTime
  const remaining = duration * 60 * 1000 - elapsed // duration en minutes
  return Math.max(0, Math.floor(remaining / 1000))
}

// Helpers pour la géométrie et les positions
export const isPointInRectangle = (point, rect) => {
  return point.x >= rect.x && 
         point.x <= rect.x + rect.width && 
         point.y >= rect.y && 
         point.y <= rect.y + rect.height
}

export const calculateMidpoint = (point1, point2) => {
  return {
    x: (point1.x + point2.x) / 2,
    y: (point1.y + point2.y) / 2
  }
}

// Helpers pour la validation
export const validateToolSelection = (tool, procedureStep) => {
  if (!procedureStep.tools.includes(tool.id)) {
    return {
      valid: false,
      message: `Outil ${tool.name} non recommandé pour cette étape`
    }
  }
  
  if (tool.safety === 'high-risk' && !procedureStep.risks.includes('bleeding')) {
    return {
      valid: false,
      message: `Outil à haut risque détecté. Vérification de sécurité requise.`
    }
  }
  
  return { valid: true, message: 'Outil approprié' }
}

// Helpers pour le formatage
export const formatDistance = (distance) => {
  return `${distance.toFixed(1)}mm`
}

export const formatPercentage = (value) => {
  return `${Math.round(value * 100)}%`
}

// Helper pour la génération d'IDs uniques
export const generateId = (prefix = '') => {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}