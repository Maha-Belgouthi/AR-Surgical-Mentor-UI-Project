import React, { useState, useEffect } from 'react'

const ARCalibration = ({ onCalibrationComplete }) => {
  const [calibrationStep, setCalibrationStep] = useState(1)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Simulation de la progression de calibration
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer)
          return 100
        }
        return prev + 2
      })
    }, 100)

    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    if (progress >= 100) {
      setTimeout(() => {
        onCalibrationComplete()
      }, 1000)
    }
  }, [progress, onCalibrationComplete])

  const calibrationSteps = [
    { step: 1, title: 'Détection de l\'environnement', description: 'Scan du champ opératoire' },
    { step: 2, title: 'Alignement des marqueurs', description: 'Calibration des repères AR' },
    { step: 3, title: 'Synchronisation des données', description: 'Intégration des scans patient' },
    { step: 4, title: 'Vérification de la précision', description: 'Test de superposition RA' }
  ]

  return (
    <div className="w-full h-full bg-black flex items-center justify-center p-8">
      <div className="max-w-2xl w-full text-center">
        {/* Animation de calibration */}
        <div className="relative mb-8">
          <div className="w-48 h-48 border-4 border-green-500 rounded-full animate-pulse mx-auto mb-6 relative">
            <div className="absolute inset-0 border-4 border-blue-500 rounded-full animate-spin" style={{ animationDuration: '3s' }}></div>
            <div className="absolute inset-4 border-4 border-purple-500 rounded-full animate-spin" style={{ animationDuration: '2s', animationDirection: 'reverse' }}></div>
            
            {/* Point central */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="w-8 h-8 bg-green-500 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Titre et description */}
        <h2 className="text-3xl font-bold text-white mb-4">Calibration Réalité Augmentée</h2>
        <p className="text-white/70 text-lg mb-8">
          Le système prépare l'environnement de réalité augmentée pour l'intervention
        </p>

        {/* Étapes de calibration */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          {calibrationSteps.map(step => (
            <div 
              key={step.step}
              className={`p-4 rounded-lg border transition-all ${
                calibrationStep >= step.step
                  ? 'bg-green-500/20 border-green-500 text-white'
                  : 'bg-white/10 border-white/20 text-white/50'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  calibrationStep >= step.step
                    ? 'bg-green-500 text-white'
                    : 'bg-white/20 text-white/50'
                }`}>
                  {step.step}
                </div>
                <div className="text-left">
                  <div className="font-semibold">{step.title}</div>
                  <div className="text-sm opacity-80">{step.description}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Barre de progression */}
        <div className="mb-6">
          <div className="flex justify-between text-white/70 text-sm mb-2">
            <span>Progression</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-green-500 to-blue-500 h-3 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-blue-500/20 p-4 rounded-lg border border-blue-500/30 mb-6">
          <div className="text-blue-300 font-semibold mb-2">Instructions</div>
          <div className="text-white/80 text-sm">
            {calibrationStep === 1 && '➡️ Scannez lentement le champ opératoire avec votre dispositif AR'}
            {calibrationStep === 2 && '➡️ Assurez-vous que tous les marqueurs sont bien visibles'}
            {calibrationStep === 3 && '➡️ Synchronisation des données DICOM en cours...'}
            {calibrationStep === 4 && '➡️ Vérification de la précision de superposition'}
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-center space-x-4">
          <button className="bg-white/20 hover:bg-white/30 text-white px-6 py-3 rounded-xl transition-colors">
            Calibration Manuelle
          </button>
          <button className="bg-red-500/20 hover:bg-red-500/30 text-red-300 px-6 py-3 rounded-xl transition-colors">
            Annuler
          </button>
        </div>
      </div>
    </div>
  )
}

export default ARCalibration