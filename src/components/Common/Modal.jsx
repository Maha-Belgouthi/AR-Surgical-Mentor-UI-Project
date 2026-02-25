import React, { useEffect } from 'react'

const Modal = ({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  actions,
  size = 'medium',
  closeOnOverlayClick = true,
  type = 'info'
}) => {
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const sizes = {
    small: 'max-w-md',
    medium: 'max-w-lg',
    large: 'max-w-2xl',
    xl: 'max-w-4xl'
  }

  const typeStyles = {
    info: 'border-blue-500',
    warning: 'border-yellow-500',
    error: 'border-red-500',
    success: 'border-green-500',
    confirmation: 'border-green-500'
  }

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget && closeOnOverlayClick) {
      onClose()
    }
  }

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
      onClick={handleOverlayClick}
    >
      <div 
        className={`
          bg-gray-900 border-l-4 ${typeStyles[type]} border border-white/20 rounded-2xl shadow-2xl 
          w-full ${sizes[size]} max-h-[90vh] overflow-hidden transform transition-all duration-300
          animate-in fade-in-0 zoom-in-95
        `}
      >
        {/* Header */}
        {(title || onClose) && (
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            {title && (
              <h2 className="text-xl font-bold text-white">{title}</h2>
            )}
            
            {onClose && (
              <button
                onClick={onClose}
                className="text-white/70 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        )}

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          {children}
        </div>

        {/* Actions */}
        {actions && (
          <div className="flex justify-end space-x-3 p-6 border-t border-white/10 bg-white/5">
            {actions}
          </div>
        )}
      </div>
    </div>
  )
}

// Modal spécialisé pour la confirmation de fin de procédure
const ProcedureCompletionModal = ({ isOpen, onClose, onConfirm, isTrainingMode = false }) => {
  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose}
      type="confirmation"
      size="medium"
    >
      <div className="text-center space-y-6">
        {/* Icône et titre */}
        <div className="flex justify-center">
          <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center border border-green-500/30">
            <span className="text-2xl">✅</span>
          </div>
        </div>
        
        <div>
          <h3 className="text-xl font-bold text-white mb-2">
            Confirmer la Fin de Procédure
          </h3>
          <p className="text-white/70">
            {isTrainingMode 
              ? "Vous êtes sur le point de terminer la session de formation."
              : "Vous êtes sur le point de marquer cette intervention chirurgicale comme terminée."
            }
          </p>
        </div>

        {/* Résumé de la procédure */}
        <div className="bg-white/10 rounded-xl p-4 border border-white/20">
          <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">Résumé de la Procédure</h4>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-white font-bold text-lg">01:24:16</div>
              <div className="text-white/60 text-xs">Durée totale</div>
            </div>
            <div>
              <div className="text-white font-bold text-lg">3</div>
              <div className="text-white/60 text-xs">Alertes traitées</div>
            </div>
            <div>
              <div className="text-white font-bold text-lg">8/8</div>
              <div className="text-white/60 text-xs">Instruments utilisés</div>
            </div>
            <div>
              <div className="text-green-400 font-bold text-lg">95%</div>
              <div className="text-white/60 text-xs">Score d'efficacité</div>
            </div>
          </div>
        </div>

        {/* Checklist de sécurité */}
        <div className="bg-blue-500/10 rounded-xl p-4 border border-blue-500/20 text-left">
          <h4 className="text-blue-300 font-semibold mb-3 text-sm">Vérifications Finales</h4>
          <div className="space-y-2">
            <label className="flex items-center space-x-3">
              <input type="checkbox" className="w-4 h-4 rounded bg-white/20 border-white/30 text-green-500 focus:ring-green-500" />
              <span className="text-white text-sm">Hémostase complète et contrôle des saignements</span>
            </label>
            <label className="flex items-center space-x-3">
              <input type="checkbox" className="w-4 h-4 rounded bg-white/20 border-white/30 text-green-500 focus:ring-green-500" />
              <span className="text-white text-sm">Comptage et vérification de tous les instruments</span>
            </label>
            <label className="flex items-center space-x-3">
              <input type="checkbox" className="w-4 h-4 rounded bg-white/20 border-white/30 text-green-500 focus:ring-green-500" />
              <span className="text-white text-sm">Signes vitaux du patient stables</span>
            </label>
            {!isTrainingMode && (
              <label className="flex items-center space-x-3">
                <input type="checkbox" className="w-4 h-4 rounded bg-white/20 border-white/30 text-green-500 focus:ring-green-500" />
                <span className="text-white text-sm">Documentation post-opératoire complétée</span>
              </label>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex space-x-3 pt-4">
          <button
            onClick={onClose}
            className="flex-1 bg-white/10 hover:bg-white/20 text-white py-3 px-4 rounded-xl transition-all duration-200 border border-white/20 hover:border-white/40 font-semibold"
          >
            Reprendre l'Intervention
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-xl transition-all duration-200 font-semibold flex items-center justify-center space-x-2 hover:scale-105"
          >
            <span>🏁</span>
            <span>Terminer la Procédure</span>
          </button>
        </div>
      </div>
    </Modal>
  )
}

// Modal spécialisé pour l'assistance IA
const AIAssistantModal = ({ isOpen, onClose }) => {
  const recommendations = [
    "Vérifier la position de l'artère hépatique avant de procéder",
    "Maintenir une distance de sécurité de 3mm minimum des vaisseaux critiques",
    "Utiliser l'électrocautérisation pour l'hémostase des petits vaisseaux",
    "Surveiller les signes vitaux pendant la dissection",
    "Préparer les pinces hémostatiques pour les vaisseaux de plus grand calibre"
  ]

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose}
      title="🤖 Assistant IA Chirurgical"
      type="info"
      size="large"
    >
      <div className="space-y-6">
        {/* En-tête */}
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center border border-blue-500/30">
            <span className="text-2xl">🤖</span>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Recommandations Intelligentes</h3>
            <p className="text-white/70">Analyse en temps réel basée sur les données patient</p>
          </div>
        </div>

        {/* Alertes importantes */}
        <div className="bg-yellow-500/20 border border-yellow-500/30 rounded-xl p-4">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-yellow-400">⚠️</span>
            <span className="text-yellow-300 font-semibold">Alerte de Sécurité</span>
          </div>
          <p className="text-yellow-200 text-sm">
            Proximité détectée avec l'artère hépatique. Recommandation: ajuster la trajectoire de 15° vers la gauche.
          </p>
        </div>

        {/* Recommandations */}
        <div>
          <h4 className="text-white font-semibold mb-3">Recommandations pour cette étape</h4>
          <div className="space-y-2">
            {recommendations.map((rec, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-white/5 rounded-lg border border-white/10">
                <span className="text-blue-400 text-sm mt-0.5">•</span>
                <span className="text-white text-sm">{rec}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Données d'analyse */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/5 p-3 rounded-lg border border-white/10">
            <div className="text-blue-400 text-sm font-semibold">Confiance IA</div>
            <div className="text-white font-bold text-lg">94%</div>
          </div>
          <div className="bg-white/5 p-3 rounded-lg border border-white/10">
            <div className="text-green-400 text-sm font-semibold">Risque Estimé</div>
            <div className="text-white font-bold text-lg">Faible</div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex space-x-3 pt-4">
          <button
            onClick={onClose}
            className="flex-1 bg-white/10 hover:bg-white/20 text-white py-3 px-4 rounded-xl transition-all duration-200 border border-white/20 hover:border-white/40 font-semibold"
          >
            Compris
          </button>
          <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-xl transition-all duration-200 font-semibold flex items-center justify-center space-x-2">
            <span>📋</span>
            <span>Exporter Rapport</span>
          </button>
        </div>
      </div>
    </Modal>
  )
}

// Modal spécialisé pour les données biométriques
const BiometricsModal = ({ isOpen, onClose, vitalSigns }) => {
  const getStatusColor = (value, type) => {
    switch (type) {
      case 'heartRate':
        return value > 100 ? 'text-red-400' : value < 60 ? 'text-yellow-400' : 'text-green-400';
      case 'spO2':
        return value < 94 ? 'text-red-400' : 'text-green-400';
      case 'respRate':
        return value > 20 ? 'text-yellow-400' : value < 12 ? 'text-red-400' : 'text-green-400';
      default:
        return 'text-green-400';
    }
  }

  const getStatusIcon = (value, type) => {
    switch (type) {
      case 'heartRate':
        return value > 100 || value < 60 ? '⚠️' : '✅';
      case 'spO2':
        return value < 94 ? '⚠️' : '✅';
      case 'respRate':
        return value > 20 || value < 12 ? '⚠️' : '✅';
      default:
        return '✅';
    }
  }

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose}
      title="📊 Moniteur Biométrique Détaillé"
      type="info"
      size="large"
    >
      <div className="space-y-6">
        {/* En-tête avec statut global */}
        <div className="flex items-center justify-between p-4 bg-green-500/20 rounded-xl border border-green-500/30">
          <div className="flex items-center space-x-3">
            <span className="text-2xl">💚</span>
            <div>
              <div className="text-white font-semibold">Statut Patient: STABLE</div>
              <div className="text-green-300 text-sm">Tous les paramètres dans les limites normales</div>
            </div>
          </div>
          <div className="text-green-400 font-bold text-lg">OPTIMAL</div>
        </div>

        {/* Grille des signes vitaux */}
        <div className="grid grid-cols-2 gap-4">
          {/* Fréquence cardiaque */}
          <div className="bg-white/5 p-4 rounded-xl border border-white/10">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white font-semibold flex items-center space-x-2">
                <span>❤️</span>
                <span>Fréquence Cardiaque</span>
              </span>
              <span className={getStatusColor(vitalSigns.heartRate, 'heartRate')}>
                {getStatusIcon(vitalSigns.heartRate, 'heartRate')}
              </span>
            </div>
            <div className={`text-2xl font-bold ${getStatusColor(vitalSigns.heartRate, 'heartRate')}`}>
              {Math.round(vitalSigns.heartRate)} BPM
            </div>
            <div className="text-white/60 text-sm mt-1">Normale: 60-100 BPM</div>
          </div>

          {/* Pression artérielle */}
          <div className="bg-white/5 p-4 rounded-xl border border-white/10">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white font-semibold flex items-center space-x-2">
                <span>🩸</span>
                <span>Pression Artérielle</span>
              </span>
              <span className="text-green-400">✅</span>
            </div>
            <div className="text-2xl font-bold text-green-400">
              {vitalSigns.bloodPressure}
            </div>
            <div className="text-white/60 text-sm mt-1">Normale: 120/80 mmHg</div>
          </div>

          {/* Saturation O2 */}
          <div className="bg-white/5 p-4 rounded-xl border border-white/10">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white font-semibold flex items-center space-x-2">
                <span>💨</span>
                <span>Saturation O₂</span>
              </span>
              <span className={getStatusColor(vitalSigns.spO2, 'spO2')}>
                {getStatusIcon(vitalSigns.spO2, 'spO2')}
              </span>
            </div>
            <div className={`text-2xl font-bold ${getStatusColor(vitalSigns.spO2, 'spO2')}`}>
              {vitalSigns.spO2.toFixed(1)}%
            </div>
            <div className="text-white/60 text-sm mt-1">Normale: 95-100%</div>
          </div>

          {/* Fréquence respiratoire */}
          <div className="bg-white/5 p-4 rounded-xl border border-white/10">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white font-semibold flex items-center space-x-2">
                <span>🌬️</span>
                <span>Fréquence Respiratoire</span>
              </span>
              <span className={getStatusColor(vitalSigns.respRate, 'respRate')}>
                {getStatusIcon(vitalSigns.respRate, 'respRate')}
              </span>
            </div>
            <div className={`text-2xl font-bold ${getStatusColor(vitalSigns.respRate, 'respRate')}`}>
              {vitalSigns.respRate} /min
            </div>
            <div className="text-white/60 text-sm mt-1">Normale: 12-20 /min</div>
          </div>

          {/* Température */}
          <div className="bg-white/5 p-4 rounded-xl border border-white/10">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white font-semibold flex items-center space-x-2">
                <span>🌡️</span>
                <span>Température</span>
              </span>
              <span className="text-green-400">✅</span>
            </div>
            <div className="text-2xl font-bold text-green-400">
              {vitalSigns.temp}°C
            </div>
            <div className="text-white/60 text-sm mt-1">Normale: 36.5-37.5°C</div>
          </div>

          {/* Statut global */}
          <div className="bg-white/5 p-4 rounded-xl border border-white/10">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white font-semibold flex items-center space-x-2">
                <span>📈</span>
                <span>Trend</span>
              </span>
              <span className="text-green-400">↗️</span>
            </div>
            <div className="text-2xl font-bold text-green-400">
              STABLE
            </div>
            <div className="text-white/60 text-sm mt-1">Dernière mise à jour: Maintenant</div>
          </div>
        </div>

        {/* Graphique simulé */}
        <div className="bg-white/5 p-4 rounded-xl border border-white/10">
          <h4 className="text-white font-semibold mb-3">📈 Évolution Temporelle</h4>
          <div className="h-32 bg-black/20 rounded-lg flex items-end justify-between p-4">
            {[65, 72, 68, 75, 70, 78, 72].map((value, index) => (
              <div key={index} className="flex flex-col items-center">
                <div 
                  className="w-6 bg-blue-500 rounded-t transition-all duration-500"
                  style={{ height: `${value - 50}%` }}
                ></div>
                <div className="text-white/60 text-xs mt-1">{index + 1}h</div>
              </div>
            ))}
          </div>
          <div className="text-white/60 text-sm mt-2 text-center">
            Fréquence cardiaque sur les dernières heures
          </div>
        </div>

        {/* Actions */}
        <div className="flex space-x-3 pt-4">
          <button
            onClick={onClose}
            className="flex-1 bg-white/10 hover:bg-white/20 text-white py-3 px-4 rounded-xl transition-all duration-200 border border-white/20 hover:border-white/40 font-semibold"
          >
            Fermer
          </button>
          <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-xl transition-all duration-200 font-semibold flex items-center justify-center space-x-2">
            <span>📋</span>
            <span>Rapport Complet</span>
          </button>
        </div>
      </div>
    </Modal>
  )
}

// Export par défaut et exports nommés UNIQUES
export default Modal
export { 
  ProcedureCompletionModal, 
  AIAssistantModal, 
  BiometricsModal 
}