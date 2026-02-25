import React from 'react'
import { useAR } from '../../context/ARContext'
import HapticFeedback from '../UI/HapticFeedback'

const AlertView = () => {
  const { state, clearAlert } = useAR()

  if (!state.alerts.active) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-black">
        <div className="text-center">
          <div className="text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-yellow-500">Aucune alerte active</h2>
          <p className="text-gray-400 mt-2">Utilisez le bouton "Test Alerte" pour simuler une alerte</p>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-black">
      <HapticFeedback active={state.alerts.active} />
      
      {/* Alert Header */}
      <div className="flex items-center space-x-6 mb-8 animate-pulse">
        <div className="text-4xl">🚨</div>
        <div>
          <h2 className="text-2xl font-bold mb-2">ALERTE: {state.alerts.message}</h2>
          <p className="text-lg">Distance: {state.alerts.distance}</p>
          <div className="mt-3 px-4 py-2 bg-white/20 rounded-lg">
            <span className="text-yellow-300 font-semibold">🟡 VIBRATION ACTIVÉE</span>
          </div>
        </div>
      </div>

      {/* Surgical Field with Danger Zone */}
      <div className="surgical-field w-full max-w-4xl h-96 relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl border-2 border-red-500">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-32 h-32 border-4 border-red-500 rounded-full animate-pulse relative">
            <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-red-600 px-4 py-2 rounded-lg font-bold whitespace-nowrap">
              {state.alerts.message.toUpperCase()}
            </div>
          </div>
        </div>

        {/* Distance Indicator */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 backdrop-blur-md px-4 py-2 rounded-lg">
          <span className="text-red-400 font-mono">DISTANCE: {state.alerts.distance}</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-4 mt-8">
        <button
          className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-colors shadow-lg"
          onClick={clearAlert}
        >
          ✅ J'ai compris
        </button>
        <button
          className="bg-white/20 text-white px-8 py-4 rounded-2xl font-bold border border-white/40 hover:bg-white/30 transition-colors shadow-lg"
          onClick={() => {
            clearAlert()
            alert('Demande d\'aide mentor envoyée')
          }}
        >
          👨‍⚕️ Demander aide mentor
        </button>
      </div>
    </div>
  )
}

export default AlertView