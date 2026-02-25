import React, { useState } from 'react'
import AnatomyGuide from '../UI/AnatomyGuide'
import { ProcedureCompletionModal } from '../Common/Modal'

const StandardView = ({ onSurgeryComplete, isTrainingMode = false }) => {
  const [showCompletionDialog, setShowCompletionDialog] = useState(false)

  const anatomyModels = [
    {
      id: 'liver',
      type: 'organ',
      position: { top: '30%', left: '40%' },
      size: { width: '120px', height: '80px' },
      color: 'green',
      label: 'Foie'
    },
    {
      id: 'gallbladder',
      type: 'organ',
      position: { top: '35%', left: '45%' },
      size: { width: '40px', height: '60px' },
      color: 'blue',
      label: 'Vésicule Biliaire'
    },
    {
      id: 'artery',
      type: 'vessel',
      position: { top: '32%', left: '50%' },
      size: { width: '60px', height: '40px' },
      color: 'red',
      label: 'Artère Hépatique'
    }
  ]

  const handleCompleteSurgeryClick = () => {
    setShowCompletionDialog(true)
  }

  const handleConfirmCompletion = () => {
    setShowCompletionDialog(false)
    if (onSurgeryComplete) {
      onSurgeryComplete()
    }
  }

  const handleCancelCompletion = () => {
    setShowCompletionDialog(false)
  }

  return (
    <div className="w-full h-full flex items-center justify-center p-8 bg-gradient-to-br from-gray-900 to-blue-900">
      {/* Modal de confirmation réutilisable */}
      <ProcedureCompletionModal 
        isOpen={showCompletionDialog}
        onClose={handleCancelCompletion}
        onConfirm={handleConfirmCompletion}
        isTrainingMode={isTrainingMode}
      />

      <div className="surgical-field w-full h-full max-w-6xl max-h-[80vh] relative bg-gradient-to-br from-gray-800 to-gray-900 border-2 border-green-500 rounded-xl">
        {/* Guides Anatomiques */}
        <div className="absolute inset-0 pointer-events-none">
          {anatomyModels.map(model => (
            <AnatomyGuide key={model.id} model={model} />
          ))}
        </div>

        {/* Outils chirurgicaux */}
        <div className="absolute top-4 right-4 flex flex-col space-y-3">
          <div className="bg-white/20 rounded-full w-12 h-12 flex items-center justify-center border border-white/30 hover:scale-110 transition-transform cursor-pointer tooltip" data-tooltip="Scalpel">
            <span className="text-lg">🔪</span>
          </div>
          <div className="bg-white/20 rounded-full w-12 h-12 flex items-center justify-center border border-white/30 hover:scale-110 transition-transform cursor-pointer tooltip" data-tooltip="Forceps">
            <span className="text-lg">🛠️</span>
          </div>
        </div>

        {/* Signes Vitaux */}
        <div className="absolute top-4 left-20 bg-black/80 backdrop-blur-md p-3 rounded-lg border border-white/20">
          <div className="text-white space-y-2">
            <div className="flex items-center space-x-2">
              <span className="text-green-400">❤️</span>
              <span>78 BPM</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-blue-400">🌡️</span>
              <span>36.8°C</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-yellow-400">💨</span>
              <span>16 RPM</span>
            </div>
          </div>
        </div>

        {/* Bouton de Fin de Procédure */}
        <button 
          className="absolute bottom-4 right-4 bg-green-500/20 backdrop-blur-md p-3 rounded-lg border border-green-400/30 hover:bg-green-500/30 transition-all duration-300 hover:scale-105 cursor-pointer group"
          onClick={handleCompleteSurgeryClick}
        >
          <div className="flex items-center space-x-2">
            <span className="text-lg group-hover:animate-pulse">✅</span>
            <div>
              <p className="text-xs text-green-300 font-semibold">Procédure</p>
              <p className="text-xs text-green-200">Terminer l'opération</p>
            </div>
          </div>
        </button>

        {/* Indicateur de statut */}
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-green-500/20 backdrop-blur-md px-4 py-2 rounded-full border border-green-500/30">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-green-300 text-sm font-semibold">
              {isTrainingMode ? 'MODE FORMATION ACTIF' : 'SYSTÈME ACTIF'}
            </span>
          </div>
        </div>

        {/* Indicateur de mode formation */}
        {isTrainingMode && (
          <div className="absolute bottom-4 left-4 bg-yellow-500/20 backdrop-blur-md p-3 rounded-lg border border-yellow-500/30">
            <div className="flex items-center space-x-2">
              <span className="text-yellow-300 text-lg">🎓</span>
              <div>
                <p className="text-xs text-yellow-300 font-semibold">Mode Formation</p>
                <p className="text-xs text-yellow-200">Données simulées</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default StandardView