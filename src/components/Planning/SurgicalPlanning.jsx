import React, { useState } from 'react'

const SurgicalPlanning = ({ onPlanningComplete }) => {
  const [selectedTool, setSelectedTool] = useState(null)
  const [annotations, setAnnotations] = useState([])

  const planningTools = [
    { id: 'incision', name: 'Marquer Incision', icon: '📐', color: 'blue' },
    { id: 'risk', name: 'Zones à Risque', icon: '⚠️', color: 'yellow' },
    { id: 'landmark', name: 'Points de Repère', icon: '🎯', color: 'green' },
    { id: 'vessel', name: 'Vaisseaux', icon: '🩸', color: 'red' },
    { id: 'nerve', name: 'Nerfs', icon: '⚡', color: 'purple' },
    { id: 'target', name: 'Zone Cible', icon: '⭐', color: 'orange' }
  ]

  const handleToolSelect = (tool) => {
    setSelectedTool(tool)
    console.log('Outil sélectionné:', tool.name)
  }

  const handlePlanningComplete = () => {
    console.log('Planification terminée')
    onPlanningComplete()
  }

  return (
    <div className="w-full h-full bg-gray-900 p-6">
      <div className="flex h-full space-x-6">
        {/* Viewer 3D */}
        <div className="flex-1 bg-black rounded-xl border-2 border-green-500/50 relative overflow-hidden">
          {/* En-tête du viewer */}
          <div className="absolute top-0 left-0 right-0 bg-green-500/20 backdrop-blur-md p-4 border-b border-green-500/30 z-10">
            <div className="flex justify-between items-center">
              <h3 className="text-white font-semibold">Modèle Anatomique 3D - Patient</h3>
              <div className="flex space-x-2">
                <button className="bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded-lg text-sm">
                  Rotation
                </button>
                <button className="bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded-lg text-sm">
                  Zoom
                </button>
                <button className="bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded-lg text-sm">
                  Reset
                </button>
              </div>
            </div>
          </div>

          {/* Zone de rendu 3D (simulée) */}
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">🦴</div>
              <h3 className="text-white text-xl mb-2">Modèle 3D Chargé</h3>
              <p className="text-white/60">Zone de visualisation du modèle anatomique patient</p>
              
              {/* Annotations simulées */}
              {selectedTool && (
                <div className="mt-6 p-4 bg-blue-500/20 rounded-lg border border-blue-500/30">
                  <div className="text-blue-300 font-semibold">
                    Mode: {selectedTool.name}
                  </div>
                  <p className="text-white/80 text-sm mt-1">
                    Cliquez sur le modèle pour placer des annotations
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
        
        {/* Panneau d'outils de planification */}
        <div className="w-80 bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
          <h3 className="text-white font-semibold text-lg mb-6">🛠️ Outils de Planification</h3>
          
          {/* Outils */}
          <div className="space-y-3 mb-8">
            {planningTools.map(tool => (
              <button
                key={tool.id}
                onClick={() => handleToolSelect(tool)}
                className={`w-full text-left p-4 rounded-lg border transition-all duration-200 ${
                  selectedTool?.id === tool.id
                    ? `bg-${tool.color}-500/30 border-${tool.color}-500 scale-105`
                    : 'bg-white/5 border-white/20 hover:bg-white/10'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-xl">{tool.icon}</span>
                  <span className="text-white font-medium">{tool.name}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Actions de planification */}
          <div className="space-y-3">
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2">
              <span>👨‍⚕️</span>
              <span>Inviter Mentor</span>
            </button>
            
            <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2">
              <span>📊</span>
              <span>Simuler Procédure</span>
            </button>
            
            <button 
              onClick={handlePlanningComplete}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
            >
              <span>🚀</span>
              <span>Commencer l'Opération</span>
            </button>
          </div>

          {/* Statut de la planification */}
          <div className="mt-6 p-4 bg-yellow-500/20 rounded-lg border border-yellow-500/30">
            <div className="text-yellow-300 font-semibold text-sm mb-1">Statut de Planification</div>
            <div className="text-white text-sm">Prêt pour la calibration RA</div>
            <div className="w-full bg-yellow-500/30 rounded-full h-2 mt-2">
              <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '85%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SurgicalPlanning