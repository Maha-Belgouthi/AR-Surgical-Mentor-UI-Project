export const anatomyModels = [
  {
    id: 'liver',
    name: 'Foie',
    type: 'organ',
    position: { x: 40, y: 30 },
    size: { width: 120, height: 80 },
    color: 'green',
    riskLevel: 'low',
    description: 'Organe principal de détoxification',
    vital: true
  },
  {
    id: 'gallbladder',
    name: 'Vésicule Biliaire',
    type: 'organ',
    position: { x: 45, y: 35 },
    size: { width: 40, height: 60 },
    color: 'blue',
    riskLevel: 'medium',
    description: 'Stocke et concentre la bile',
    vital: false
  },
  {
    id: 'hepatic-artery',
    name: 'Artère Hépatique',
    type: 'vessel',
    position: { x: 50, y: 32 },
    size: { width: 60, height: 40 },
    color: 'red',
    riskLevel: 'high',
    description: 'Approvisionne le foie en sang oxygéné',
    vital: true
  }
]

export const alertTypes = {
  DANGER: {
    color: 'red',
    icon: '🚨',
    sound: 'alert',
    haptic: 'high',
    priority: 1
  },
  WARNING: {
    color: 'yellow',
    icon: '⚠️',
    sound: 'alert',
    haptic: 'medium',
    priority: 2
  },
  INFO: {
    color: 'blue',
    icon: 'ℹ️',
    sound: 'confirmation',
    haptic: 'low',
    priority: 3
  },
  SUCCESS: {
    color: 'green',
    icon: '✅',
    sound: 'confirmation',
    haptic: null,
    priority: 4
  }
}

export const vitalSignsRanges = {
  heartRate: { min: 60, max: 100, critical: { min: 40, max: 140 } },
  temperature: { min: 36.0, max: 37.5, critical: { min: 35.0, max: 39.0 } },
  respiratoryRate: { min: 12, max: 20, critical: { min: 8, max: 30 } }
}