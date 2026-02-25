import React from 'react'
import { useAR } from '../../context/ARContext'

const Toolbar = () => {
  const { state, setView, triggerAlert, connectMentor } = useAR()
  
  const handleMentorConnect = () => {
    connectMentor({ name: 'Dr. Expert Chirurgical' })
    setView('mentor')
  }

  const handleAIAssistance = () => {
    // Cette fonctionnalité est maintenant gérée dans MentorView
    setView('mentor')
  }

  const handleBiometrics = () => {
    // Cette fonctionnalité est maintenant gérée dans MentorView
    setView('mentor')
  }

  const handleCapture = () => {
    const btn = document.querySelector('[data-tool="capture"]')
    if (btn) {
      const originalText = btn.innerHTML
      btn.innerHTML = '<span class="text-2xl">📸</span><span class="text-xs font-medium">Capturé!</span>'
      btn.classList.add('bg-green-500', 'bg-opacity-50')
      
      triggerAlert({
        type: 'success',
        message: 'CAPTURE RÉUSSIE',
        zone: 'Système',
        distance: null
      })
      
      setTimeout(() => {
        btn.innerHTML = originalText
        btn.classList.remove('bg-green-500', 'bg-opacity-50')
      }, 2000)
    }
  }

  const tools = [
    {
      id: 'ai-help',
      label: 'Aide IA',
      emoji: '🤖',
      action: handleAIAssistance
    },
    {
      id: 'mentor',
      label: 'Mentor',
      emoji: '👨‍⚕️',
      action: handleMentorConnect
    },
    {
      id: 'biometrics',
      label: 'Biométrie',
      emoji: '📊',
      action: handleBiometrics
    },
    {
      id: 'capture',
      label: 'Capture',
      emoji: '📷',
      action: handleCapture
    },
    {
      id: 'alert-test',
      label: 'Test Alerte',
      emoji: '🚨',
      action: () => triggerAlert({
        type: 'danger',
        message: 'ARTERE HÉPATIQUE',
        distance: '2-3mm',
        zone: 'Artère Hépatique'
      })
    }
  ]

  return (
    <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3 bg-black/70 backdrop-blur-md px-6 py-4 rounded-3xl z-50 border border-white/20 shadow-2xl">
      {tools.map(tool => (
        <button
          key={tool.id}
          data-tool={tool.id}
          className="flex flex-col items-center space-y-1 min-w-[80px] transition-all duration-300 hover:scale-110 group p-2 rounded-xl hover:bg-white/10"
          onClick={tool.action}
        >
          <span className="text-2xl group-hover:scale-110 transition-transform">{tool.emoji}</span>
          <span className="text-white text-xs font-medium">{tool.label}</span>
        </button>
      ))}
    </div>
  )
}

export default Toolbar