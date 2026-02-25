import React from 'react'
import { useAR } from '../../context/ARContext'  // Chemin corrigé

const Header = () => {
  const { state } = useAR()

  const getModeInfo = () => {
    switch (state.userMode) {
      case 'surgeon':
        return { text: '👨‍⚕️ Mode Chirurgien', color: 'blue', badge: 'bg-blue-500/20 border-blue-500/30 text-blue-300' }
      case 'training':
        return { text: '🎓 Mode Formation (Simulation)', color: 'green', badge: 'bg-green-500/20 border-green-500/30 text-green-300' }
      case 'telementor':
        return { text: '🌐 Mode TéléMentor (Supervision)', color: 'purple', badge: 'bg-purple-500/20 border-purple-500/30 text-purple-300' }
      default:
        return { text: '👨‍⚕️ Mode Chirurgien', color: 'blue', badge: 'bg-blue-500/20 border-blue-500/30 text-blue-300' }
    }
  }

  const modeInfo = getModeInfo()

  return (
    <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/80 to-transparent flex justify-between items-center z-40 backdrop-blur-md">
      {/* Informations patient et mode */}
      <div className="space-y-1">
        <div className="text-white text-sm opacity-90 font-medium">
          Patient: {state.patientInfo.name}
        </div>
        <div className="text-white text-sm opacity-90">
          Procédure: {state.patientInfo.procedure}
        </div>
        <div className={`text-xs px-2 py-1 rounded-full ${modeInfo.badge} inline-block`}>
          <span className="font-semibold">{modeInfo.text}</span>
        </div>
      </div>
      
      {/* Indicateurs techniques */}
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2 bg-white/10 px-3 py-1 rounded-full">
          <span className="text-xs">🔋</span>
          <span className="text-white text-sm">{state.patientInfo.battery}%</span>
        </div>
        
        <div className="flex items-center space-x-2 bg-white/10 px-3 py-1 rounded-full">
          <span className="text-xs">⏱️</span>
          <span className="text-white text-sm">{state.patientInfo.time}</span>
        </div>

        {/* Statut RA */}
        <div className="flex items-center space-x-2 bg-green-500/20 px-3 py-1 rounded-full border border-green-500/30">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-green-300 text-sm font-semibold">RA ACTIVE</span>
        </div>
      </div>
    </div>
  )
}

export default Header