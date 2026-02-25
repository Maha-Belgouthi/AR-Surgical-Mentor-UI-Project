import React, { useState } from 'react'
import { useAR } from '../../context/ARContext'  // Chemin corrigé

const InstrumentTracker = () => {
  const { state, updateInstrument } = useAR()
  const [isVisible, setIsVisible] = useState(true)

  const getInstrumentIcon = (name) => {
    const icons = {
      'scalpel': '🔪',
      'forceps': '🛠️',
      'hemostat': '📎',
      'retractor': '↔️',
      'scissors': '✂️'
    }
    return icons[name.toLowerCase()] || '🛠️'
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'ACTIVE': return 'text-green-400'
      case 'READY': return 'text-blue-400'
      case 'WARNING': return 'text-yellow-400'
      case 'ERROR': return 'text-red-400'
      default: return 'text-gray-400'
    }
  }

  const handleInstrumentClick = (instrumentName) => {
    const currentStatus = state.instruments[instrumentName]?.status
    const newStatus = currentStatus === 'ACTIVE' ? 'READY' : 'ACTIVE'
    updateInstrument(instrumentName, { status: newStatus, inUse: newStatus === 'ACTIVE' })
  }

  return (
    <div className="absolute left-4 bottom-20 bg-black/80 backdrop-blur-md border border-purple-500/50 rounded-xl w-64">
      {/* Header */}
      <div 
        className="flex items-center justify-between p-3 border-b border-purple-500/30 cursor-pointer"
        onClick={() => setIsVisible(!isVisible)}
      >
        <span className="text-purple-400 font-bold text-sm">INSTRUMENT TRACKER</span>
        <span className="text-purple-400 text-lg">{isVisible ? '−' : '+'}</span>
      </div>

      {/* Instruments List */}
      {isVisible && (
        <div className="p-3 space-y-2 max-h-64 overflow-y-auto">
          {Object.entries(state.instruments).map(([name, instrument]) => (
            <div
              key={name}
              className={`p-2 rounded-lg border transition-all cursor-pointer ${
                instrument.inUse 
                  ? 'bg-purple-500/20 border-purple-500' 
                  : 'bg-gray-800/50 border-gray-700'
              }`}
              onClick={() => handleInstrumentClick(name)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-lg">{getInstrumentIcon(name)}</span>
                  <div>
                    <div className="text-white text-sm font-medium capitalize">
                      {name === 'scalpel' ? 'Scalpel n°15' : name}
                    </div>
                    <div className="text-gray-400 text-xs">{instrument.location}</div>
                  </div>
                </div>
                <div className={`text-xs font-bold ${getStatusColor(instrument.status)}`}>
                  {instrument.status}
                </div>
              </div>
              
              {instrument.inUse && (
                <div className="mt-2 flex items-center justify-between">
                  <div className="w-full bg-gray-700 rounded-full h-1.5">
                    <div className="bg-green-500 h-1.5 rounded-full animate-pulse" style={{ width: '70%' }}></div>
                  </div>
                  <span className="text-green-400 text-xs ml-2">IN USE</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default InstrumentTracker