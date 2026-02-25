import React from 'react'

const LoginScreen = ({ onLogin, onTrainingMode, onTeleMentorMode }) => {
  const handleSurgeonLogin = () => {
    console.log('Connexion Chirurgien - Mode Complet')
    onLogin('surgeon')
  }

  const handleTrainingMode = () => {
    console.log('Mode Formation - Simulation')
    onLogin('training')
  }

  const handleTeleMentorMode = () => {
    console.log('Mode TéléMentorat - Supervision')
    onLogin('telementor')
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center p-8">
      <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 shadow-2xl max-w-md w-full">
        {/* Logo et Titre */}
        <div className="text-center mb-8">
          <div className="text-4xl mb-4">👨‍⚕️</div>
          <h1 className="text-3xl font-bold text-white mb-2">AR Surgical Mentor</h1>
          <p className="text-white/70 text-lg">Système de Guidage Chirurgical en Réalité Augmentée</p>
        </div>
        
        {/* Boutons de Connexion */}
        <div className="space-y-4">
          <button 
            onClick={handleSurgeonLogin}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 px-6 rounded-xl transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-3"
          >
            <span className="text-xl">👨‍⚕️</span>
            <span className="font-semibold">Connexion Chirurgien</span>
          </button>
          
          <button 
            onClick={handleTrainingMode}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-4 px-6 rounded-xl transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-3"
          >
            <span className="text-xl">🎓</span>
            <span className="font-semibold">Mode Formation</span>
          </button>
          
          <button 
            onClick={handleTeleMentorMode}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-4 px-6 rounded-xl transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-3"
          >
            <span className="text-xl">🌐</span>
            <span className="font-semibold">Mode TéléMentorat</span>
          </button>
        </div>

        {/* Descriptions des modes */}
        <div className="mt-6 space-y-3 text-sm">
          <div className="flex items-start space-x-2 text-white/70">
            <span>👨‍⚕️</span>
            <span><strong>Chirurgien</strong> : Flux complet patient → planification → opération</span>
          </div>
          <div className="flex items-start space-x-2 text-white/70">
            <span>🎓</span>
            <span><strong>Formation</strong> : Interface chirurgie directe avec données simulées</span>
          </div>
          <div className="flex items-start space-x-2 text-white/70">
            <span>🌐</span>
            <span><strong>TéléMentorat</strong> : Interface mentor pour supervision à distance</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginScreen