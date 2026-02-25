import React from 'react'
import { useAR } from '../../context/ARContext'  // Chemin corrigé

const Navigation = () => {
  const { state, setView } = useAR()

  const views = [
    { id: 'standard', label: 'Vue Standard', emoji: '👁️' },
    { id: 'alert', label: 'Vue Alerte', emoji: '⚠️' },
    { id: 'mentor', label: 'Vue Mentor', emoji: '👨‍⚕️' }
  ]

  return (
    <div className="absolute bottom-4 left-4 flex space-x-2 z-50">
      {views.map(view => (
        <button
          key={view.id}
          className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 flex items-center space-x-2 ${
            state.currentView === view.id 
              ? 'bg-blue-600 text-white shadow-lg' 
              : 'bg-white/10 text-white/80 hover:bg-white/20 hover:text-white'
          }`}
          onClick={() => setView(view.id)}
        >
          <span className="text-lg">{view.emoji}</span>
          <span className="text-sm">{view.label}</span>
        </button>
      ))}
    </div>
  )
}

export default Navigation