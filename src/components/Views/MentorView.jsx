import React, { useEffect, useState } from 'react'
import { useAR } from '../../context/ARContext'
import AnatomyGuide from '../UI/AnatomyGuide'
import { AIAssistantModal, BiometricsModal } from '../Common/Modal'

const MentorView = ({ isTeleMentorMode = false }) => {
  const { state, connectMentor, disconnectMentor, setView } = useAR()
  const [showAIModal, setShowAIModal] = useState(false)
  const [showBiometricsModal, setShowBiometricsModal] = useState(false)

  // Anatomie models identiques à votre capture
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

  // En mode télémentorat, on simule une connexion automatique
  useEffect(() => {
    if (isTeleMentorMode && !state.mentor.connected) {
      connectMentor({ name: 'Dr. Expert TéléMentor' })
    }
  }, [isTeleMentorMode, state.mentor.connected, connectMentor])

  const handleConnectMentor = () => {
    connectMentor({ name: 'Dr. Sophie Martin' })
  }

  const handleDisconnectMentor = () => {
    disconnectMentor()
    setView('standard')
  }

  const handleReturnToSurgery = () => {
    setView('standard')
  }

  const handleAIAssistance = () => {
    setShowAIModal(true)
  }

  const handleBiometrics = () => {
    setShowBiometricsModal(true)
  }

  const handleCapture = () => {
    // Simulation de capture d'écran avec feedback
    console.log('📸 Capture d\'écran effectuée')
  }

  if (!state.mentor.connected && !isTeleMentorMode) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-900 to-blue-900">
        <div className="text-center bg-black/50 backdrop-blur-md p-8 rounded-2xl border border-white/20 max-w-md">
          <div className="text-6xl mb-4">👨‍⚕️</div>
          <h2 className="text-2xl font-bold text-blue-400 mb-4">Mentor Non Connecté</h2>
          <p className="text-gray-300 mb-6">Connectez-vous avec un mentor pour obtenir de l'aide et des annotations en temps réel</p>
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold transition-all duration-300 hover:scale-105 shadow-lg w-full"
            onClick={handleConnectMentor}
          >
            🔗 Se Connecter au Mentor
          </button>
          
          <div className="mt-6 p-4 bg-blue-500/20 rounded-lg border border-blue-500/30">
            <h3 className="text-blue-300 font-semibold mb-2">Fonctionnalités du Mentor</h3>
            <ul className="text-white/80 text-sm space-y-1 text-left">
              <li>✅ Annotations en temps réel</li>
              <li>✅ Guidance vocale et visuelle</li>
              <li>✅ Partage d'écran et vidéo</li>
              <li>✅ Feedback immédiat sur les gestes</li>
            </ul>
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* Modales */}
      <AIAssistantModal 
        isOpen={showAIModal} 
        onClose={() => setShowAIModal(false)} 
      />
      
      <BiometricsModal 
        isOpen={showBiometricsModal} 
        onClose={() => setShowBiometricsModal(false)}
        vitalSigns={state.vitalSigns}
      />

      <div className="w-full h-full flex flex-col bg-gradient-to-br from-gray-900 to-blue-900">
        {/* En-tête Mentor amélioré */}
        <div className="bg-blue-600/90 p-4 flex justify-between items-center border-b border-blue-400/30 backdrop-blur-md">
          <div className="flex items-center space-x-4">
            <span className="bg-green-500 px-3 py-1 rounded-full text-sm font-semibold">
              🟢 {isTeleMentorMode ? 'TÉLÉMENTOR ACTIF' : 'MENTOR CONNECTÉ'}
            </span>
            <div>
              <span className="font-semibold text-white">
                {state.mentor.name}
              </span>
              <span className="text-blue-200 text-sm ml-3">📞 {state.mentor.sessionTime}</span>
            </div>
          </div>
          
          <div className="flex space-x-2">
            <button className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg border border-white/30 text-sm font-semibold transition-colors flex items-center space-x-2">
              <span>🎤</span>
              <span>Audio</span>
            </button>
            <button className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg border border-white/30 text-sm font-semibold transition-colors flex items-center space-x-2">
              <span>📹</span>
              <span>Vidéo</span>
            </button>
            <button className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg border border-white/30 text-sm font-semibold transition-colors flex items-center space-x-2">
              <span>✏️</span>
              <span>Annoter</span>
            </button>
          </div>
        </div>

        {/* Zone principale */}
        <div className="flex-1 flex">
          {/* Champ opératoire principal - CENTRE */}
          <div className="flex-1 p-6">
            <div className="surgical-field w-full h-full relative bg-gradient-to-br from-gray-900 to-gray-800 border-2 border-green-500 rounded-xl">
              
              {/* Guides anatomiques */}
              <div className="absolute inset-0 pointer-events-none">
                {anatomyModels.map(model => (
                  <AnatomyGuide key={model.id} model={model} />
                ))}
              </div>

              {/* Indicateur de transmission en direct */}
              <div className="absolute top-4 right-4 bg-red-500 px-3 py-1 rounded-full text-sm font-semibold animate-pulse flex items-center space-x-2">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span>EN DIRECT</span>
              </div>

              {/* Signes vitaux simplifiés - GAUCHE */}
              <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md p-3 rounded-lg border border-white/20">
                <div className="text-white space-y-2">
                  <div className="flex items-center space-x-3">
                    <span className="text-green-400 text-lg">❤️</span>
                    <div>
                      <div className="text-sm font-semibold">{Math.round(state.vitalSigns.heartRate)} BPM</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-blue-400 text-lg">🌡️</span>
                    <div>
                      <div className="text-sm font-semibold">{state.vitalSigns.temp}°C</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-yellow-400 text-lg">💨</span>
                    <div>
                      <div className="text-sm font-semibold">{state.vitalSigns.respRate} RPM</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Outils chirurgicaux - DROITE */}
              <div className="absolute top-4 right-20 flex flex-col space-y-3">
                <div className="bg-white/20 rounded-full w-12 h-12 flex items-center justify-center border border-white/30 hover:scale-110 transition-transform cursor-pointer tooltip" data-tooltip="Scalpel">
                  <span className="text-lg">🔪</span>
                </div>
                <div className="bg-white/20 rounded-full w-12 h-12 flex items-center justify-center border border-white/30 hover:scale-110 transition-transform cursor-pointer tooltip" data-tooltip="Forceps">
                  <span className="text-lg">🛠️</span>
                </div>
              </div>

              {/* Bouton assistance IA - BAS GAUCHE */}
              <button 
                className="absolute bottom-4 left-4 bg-blue-500/20 backdrop-blur-md p-3 rounded-lg border border-blue-400/30 hover:bg-blue-500/30 transition-colors cursor-pointer"
                onClick={handleAIAssistance}
              >
                <div className="flex items-center space-x-2">
                  <span className="text-lg">🤖</span>
                  <div>
                    <p className="text-xs text-blue-300 font-semibold">IA Active</p>
                    <p className="text-xs text-blue-200">Prête à assister</p>
                  </div>
                </div>
              </button>

              {/* Indicateur central de statut */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-green-500/20 backdrop-blur-md px-6 py-3 rounded-full border border-green-500/30">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-green-300 font-semibold">INTERVENTION EN COURS</span>
                </div>
              </div>

              {/* Annotations du mentor */}
              {state.mentor.annotations.map((annotation, index) => (
                <div
                  key={index}
                  className="absolute p-2 bg-yellow-500/80 text-black font-semibold rounded-lg border-2 border-yellow-600 animate-pulse"
                  style={{
                    top: `${annotation.position?.y || 40}%`,
                    left: `${annotation.position?.x || 50}%`
                  }}
                >
                  <div className="flex items-center space-x-1">
                    <span>👆</span>
                    <span>{annotation.text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Panneau latéral DROITE */}
          <div className="w-80 bg-gray-900/80 backdrop-blur-md border-l border-gray-700 flex flex-col">
            
            {/* Moniteur des signes vitaux */}
            <div className="bg-black/80 backdrop-blur-md border border-blue-500/50 rounded-xl p-4 m-4">
              <h3 className="text-blue-400 font-bold text-sm mb-3 text-center uppercase tracking-wide">VITAL SIGNS MONITOR</h3>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-white text-sm flex items-center space-x-2">
                    <span>❤️</span>
                    <span>Heart Rate</span>
                  </span>
                  <span className="text-green-400 font-bold">{Math.round(state.vitalSigns.heartRate)} BPM</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-white text-sm flex items-center space-x-2">
                    <span>🩸</span>
                    <span>BP</span>
                  </span>
                  <span className="text-green-400 font-bold">{state.vitalSigns.bloodPressure}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-white text-sm flex items-center space-x-2">
                    <span>💨</span>
                    <span>SpO₂</span>
                  </span>
                  <span className="text-green-400 font-bold">{state.vitalSigns.spO2.toFixed(1)}%</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-white text-sm flex items-center space-x-2">
                    <span>🌬️</span>
                    <span>Resp. Rate</span>
                  </span>
                  <span className="text-green-400 font-bold">{state.vitalSigns.respRate} /min</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-white text-sm flex items-center space-x-2">
                    <span>🌡️</span>
                    <span>Temp</span>
                  </span>
                  <span className="text-green-400 font-bold">{state.vitalSigns.temp}°C</span>
                </div>
              </div>

              {/* Barre de statut */}
              <div className="mt-4 p-2 bg-green-500/20 border border-green-500/50 rounded text-center">
                <span className="text-green-400 text-sm font-bold uppercase">{state.vitalSigns.status}</span>
              </div>
            </div>

            {/* Tracker d'instruments */}
            <div className="bg-black/80 backdrop-blur-md border border-purple-500/50 rounded-xl p-4 m-4 flex-1">
              <h3 className="text-purple-400 font-bold text-sm mb-3 text-center uppercase tracking-wide">INSTRUMENT TRACKER</h3>
              
              <div className="space-y-3">
                {Object.entries(state.instruments).map(([name, instrument]) => (
                  <div key={name} className="flex items-center justify-between p-2 bg-white/5 rounded-lg border border-white/10">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg">
                        {name === 'scalpel' ? '🔪' : name === 'forceps' ? '🛠️' : '📎'}
                      </span>
                      <span className="text-white text-sm capitalize">
                        {name === 'scalpel' ? 'Scalpel n°15' : name}
                      </span>
                    </div>
                    <div className={`px-2 py-1 rounded text-xs font-bold ${
                      instrument.status === 'ACTIVE' 
                        ? 'bg-green-500/20 text-green-300 border border-green-500/30'
                        : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                    }`}>
                      {instrument.status === 'ACTIVE' ? 'ACTIF' : 'PRÊT'}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contrôles rapides */}
            <div className="p-4 border-t border-gray-700">
              <div className="grid grid-cols-2 gap-2">
                <button 
                  className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center space-x-1"
                  onClick={handleCapture}
                >
                  <span>📸</span>
                  <span>Capture</span>
                </button>
                <button 
                  className="bg-green-600 hover:bg-green-700 text-white py-2 px-3 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center space-x-1"
                  onClick={handleBiometrics}
                >
                  <span>📊</span>
                  <span>Données</span>
                </button>
                <button 
                  className="bg-purple-600 hover:bg-purple-700 text-white py-2 px-3 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center space-x-1"
                  onClick={handleAIAssistance}
                >
                  <span>🎯</span>
                  <span>IA</span>
                </button>
                <button className="bg-red-600 hover:bg-red-700 text-white py-2 px-3 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center space-x-1">
                  <span>⚠️</span>
                  <span>Alerte</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Barre d'outils du bas */}
        <div className="bg-gray-800/80 backdrop-blur-md border-t border-gray-700 p-4">
          <div className="flex justify-between items-center">
            {/* Informations patient */}
            <div className="text-white">
              <div className="font-semibold">Patient: {state.patientInfo.name}</div>
              <div className="text-sm text-white/70">Procédure: {state.patientInfo.procedure}</div>
            </div>

            {/* Contrôles de session */}
            <div className="flex space-x-3">
              <button className="bg-white/10 hover:bg-white/20 text-white px-6 py-2 rounded-xl border border-white/20 transition-colors font-semibold">
                💾 Enregistrer Session
              </button>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl transition-colors font-semibold flex items-center space-x-2">
                <span>📋</span>
                <span>Rapport Live</span>
              </button>
              {!isTeleMentorMode && (
                <button
                  className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-xl transition-colors font-semibold"
                  onClick={handleDisconnectMentor}
                >
                  📞 Déconnecter
                </button>
              )}
              {isTeleMentorMode && (
                <button
                  className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-xl transition-colors font-semibold"
                  onClick={handleReturnToSurgery}
                >
                  🏠 Retour Chirurgie
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default MentorView