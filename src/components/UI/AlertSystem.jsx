import React, { useEffect } from 'react'
import { useAR } from '../../context/ARContext'  // Chemin corrigé

const AlertSystem = () => {
  const { state, clearAlert } = useAR()

  useEffect(() => {
    // Auto-dismiss pour les alertes non critiques
    if (state.alerts.active && state.alerts.type !== 'danger') {
      const timer = setTimeout(() => {
        clearAlert()
      }, 5000)

      return () => clearTimeout(timer)
    }
  }, [state.alerts.active, state.alerts.type, clearAlert])

  if (!state.alerts.active) return null

  const getAlertStyle = () => {
    const baseStyle = "fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 p-6 rounded-2xl shadow-2xl backdrop-blur-md border-2 max-w-md w-full text-center"
    
    switch (state.alerts.type) {
      case 'danger':
        return `${baseStyle} bg-red-500/90 border-red-700 text-white`
      case 'warning':
        return `${baseStyle} bg-yellow-500/90 border-yellow-700 text-white`
      default:
        return `${baseStyle} bg-blue-500/90 border-blue-700 text-white`
    }
  }

  return (
    <div className={getAlertStyle()}>
      {/* En-tête de l'alerte */}
      <div className="flex items-center justify-center space-x-3 mb-4">
        <span className="text-3xl">⚠️</span>
        <h2 className="text-xl font-bold">ALERTE SYSTÈME</h2>
      </div>

      {/* Message principal */}
      <div className="mb-4">
        <div className="text-lg font-semibold mb-2">{state.alerts.message}</div>
        {state.alerts.zone && (
          <div className="text-sm opacity-90">Zone: {state.alerts.zone}</div>
        )}
        {state.alerts.distance && (
          <div className="text-sm opacity-90">Distance: {state.alerts.distance}</div>
        )}
      </div>

      {/* Indicateur de vibration */}
      <div className="bg-white/20 rounded-lg p-3 mb-4">
        <div className="flex items-center justify-center space-x-2">
          <span className="text-xl">🟡</span>
          <span className="font-semibold">VIBRATION ACTIVE</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex space-x-3">
        <button
          onClick={clearAlert}
          className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-xl font-semibold transition-colors"
        >
          ✅ J'ai compris
        </button>
        <button
          onClick={() => {
            clearAlert()
            // Simuler la connexion au mentor
            alert('Demande d\'aide mentor envoyée')
          }}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-xl font-semibold transition-colors"
        >
          👨‍⚕️ Aide Mentor
        </button>
      </div>
    </div>
  )
}

export default AlertSystem