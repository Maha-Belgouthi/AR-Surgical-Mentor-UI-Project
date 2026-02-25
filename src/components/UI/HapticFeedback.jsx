import React, { useEffect } from 'react'

const HapticFeedback = ({ active }) => {
  useEffect(() => {
    if (active) {
      document.body.classList.add('animate-vibrate')
      
      // Simuler le feedback haptique
      try {
        if (navigator.vibrate) {
          navigator.vibrate([200, 100, 200, 100, 200])
        }
      } catch (e) {
        console.log('Vibration API non supportée')
      }

      const timer = setTimeout(() => {
        document.body.classList.remove('animate-vibrate')
      }, 2000)

      return () => {
        clearTimeout(timer)
        document.body.classList.remove('animate-vibrate')
      }
    }
  }, [active])

  if (!active) return null

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      <div className="absolute inset-0 bg-red-500/10 animate-pulse"></div>
    </div>
  )
}

export default HapticFeedback