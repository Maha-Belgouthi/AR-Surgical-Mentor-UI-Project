import React, { useState } from 'react'
import { useAR } from '../../context/ARContext'  // Chemin corrigé

const ProcedureGuide = () => {
  const { state, updateProcedureStep } = useAR()
  const [isExpanded, setIsExpanded] = useState(false)

  const steps = [
    { id: 1, title: "Incision Initiale", description: "Réaliser une incision de 3cm le long de la ligne marquée", duration: "2-3 min", critical: true },
    { id: 2, title: "Dissection Tissulaire", description: "Disséction prudente à travers le tissu sous-cutané", duration: "5 min", critical: false },
    { id: 3, title: "Hémostase", description: "Contrôler le saignement par électrocautérisation", duration: "3 min", critical: true },
    { id: 4, title: "Exposition Cible", description: "Exposer la zone chirurgicale cible", duration: "4 min", critical: false },
  ]

  return (
    <div className={`absolute left-4 top-20 bg-black/80 backdrop-blur-md border border-green-500/50 rounded-xl transition-all duration-300 ${isExpanded ? 'w-80' : 'w-12'}`}>
      {/* Header */}
      <div 
        className="flex items-center justify-between p-3 border-b border-green-500/30 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        {isExpanded && <span className="text-green-400 font-bold text-sm">PROCEDURE GUIDE</span>}
        <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
          <span className="text-black text-xs font-bold">{state.procedure.currentStep}</span>
        </div>
      </div>

      {/* Steps List */}
      {isExpanded && (
        <div className="p-3 space-y-2 max-h-96 overflow-y-auto">
          {steps.map((step) => (
            <div
              key={step.id}
              className={`p-3 rounded-lg border cursor-pointer transition-all ${
                step.id === state.procedure.currentStep
                  ? 'bg-green-500/20 border-green-500 shadow-lg shadow-green-500/20'
                  : step.id < state.procedure.currentStep
                  ? 'bg-gray-700/50 border-gray-600'
                  : 'bg-gray-800/50 border-gray-700'
              } ${step.critical ? 'border-l-4 border-l-red-500' : ''}`}
              onClick={() => updateProcedureStep(step.id)}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-2">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    step.id === state.procedure.currentStep 
                      ? 'bg-green-500 text-white' 
                      : step.id < state.procedure.currentStep 
                      ? 'bg-gray-600 text-gray-300' 
                      : 'bg-gray-700 text-gray-400'
                  }`}>
                    {step.id}
                  </div>
                  <span className={`font-medium ${
                    step.id === state.procedure.currentStep ? 'text-green-300' : 'text-white'
                  }`}>
                    {step.title}
                  </span>
                </div>
                {step.critical && (
                  <span className="text-red-400 text-xs font-bold">CRITIQUE</span>
                )}
              </div>
              
              {step.id === state.procedure.currentStep && (
                <div className="mt-2 pl-8">
                  <p className="text-gray-300 text-sm">{step.description}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-yellow-400 text-xs">⏱️ {step.duration}</span>
                    <button className="text-green-400 text-xs font-bold hover:text-green-300">
                      MARQUER TERMINÉ →
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ProcedureGuide