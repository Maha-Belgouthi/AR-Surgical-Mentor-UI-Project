import { useState, useCallback, useRef } from 'react'

export const useHaptic = () => {
  const [hapticEnabled, setHapticEnabled] = useState(true)
  const vibrationTimeout = useRef(null)

  // Simulation de feedback haptique avec différentes intensités
  const triggerHaptic = useCallback((intensity = 'medium', duration = 1000) => {
    if (!hapticEnabled) return

    const intensities = {
      low: { pattern: [50, 50, 50], amplitude: 0.3 },
      medium: { pattern: [100, 50, 100], amplitude: 0.6 },
      high: { pattern: [200, 100, 200], amplitude: 0.9 },
      danger: { pattern: [300, 150, 300, 150, 300], amplitude: 1.0 }
    }

    const config = intensities[intensity] || intensities.medium

    // Simuler la vibration avec une classe CSS
    document.body.classList.add('animate-vibrate')
    
    // Si le navigateur supporte l'API Vibration
    if (navigator.vibrate && 'vibrate' in navigator) {
      navigator.vibrate(config.pattern)
    }

    // Ajouter un effet visuel de vibration
    const vibrationElement = document.createElement('div')
    vibrationElement.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(255, 0, 0, ${config.amplitude * 0.05});
      pointer-events: none;
      z-index: 10000;
      animation: pulse 0.5s ease-in-out;
    `
    document.body.appendChild(vibrationElement)

    // Nettoyer après la durée spécifiée
    if (vibrationTimeout.current) {
      clearTimeout(vibrationTimeout.current)
    }

    vibrationTimeout.current = setTimeout(() => {
      document.body.classList.remove('animate-vibrate')
      if (vibrationElement.parentNode) {
        vibrationElement.parentNode.removeChild(vibrationElement)
      }
      if (navigator.vibrate) {
        navigator.vibrate(0) // Arrêter la vibration
      }
    }, duration)

    return () => {
      if (vibrationTimeout.current) {
        clearTimeout(vibrationTimeout.current)
      }
      document.body.classList.remove('animate-vibrate')
      if (vibrationElement.parentNode) {
        vibrationElement.parentNode.removeChild(vibrationElement)
      }
    }
  }, [hapticEnabled])

  const triggerPulse = useCallback((element, intensity = 'medium') => {
    if (!hapticEnabled) return

    const elementToPulse = typeof element === 'string' 
      ? document.querySelector(element) 
      : element

    if (elementToPulse) {
      elementToPulse.classList.add('animate-pulse-medical')
      setTimeout(() => {
        elementToPulse.classList.remove('animate-pulse-medical')
      }, 2000)
    }
  }, [hapticEnabled])

  const toggleHaptic = useCallback(() => {
    setHapticEnabled(prev => !prev)
  }, [])

  const progressiveHaptic = useCallback((distance, threshold = 5) => {
    if (distance <= 1) {
      triggerHaptic('high', 2000)
    } else if (distance <= 2) {
      triggerHaptic('medium', 1500)
    } else if (distance <= threshold) {
      triggerHaptic('low', 1000)
    }
  }, [triggerHaptic])

  return {
    hapticEnabled,
    triggerHaptic,
    triggerPulse,
    toggleHaptic,
    progressiveHaptic
  }
}