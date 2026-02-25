import React from 'react'

const PostOpReview = ({ onComplete }) => {
  const procedureMetrics = {
    duration: '01:24:16',
    bloodLoss: '150ml',
    instrumentsUsed: 8,
    alertsTriggered: 3,
    mentorAssistance: true,
    successRate: 95
  }

  const performanceData = [
    { metric: 'Précision des gestes', score: 92, max: 100 },
    { metric: 'Respect des temps', score: 88, max: 100 },
    { metric: 'Gestion des alertes', score: 95, max: 100 },
    { metric: 'Utilisation des outils', score: 90, max: 100 }
  ]

  return (
    <div className="w-full h-full bg-gray-900 p-8 overflow-auto">
      <div className="max-w-6xl mx-auto">
        {/* En-tête */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Revue Post-Operatoire</h1>
          <p className="text-white/70">Analyse de la procédure et des performances</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Métriques principales */}
          <div className="col-span-2 grid grid-cols-2 gap-4">
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20">
              <div className="text-3xl font-bold text-green-400 mb-2">{procedureMetrics.duration}</div>
              <div className="text-white/70">Durée Totale</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20">
              <div className="text-3xl font-bold text-blue-400 mb-2">{procedureMetrics.bloodLoss}</div>
              <div className="text-white/70">Perte Sanguine</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20">
              <div className="text-3xl font-bold text-purple-400 mb-2">{procedureMetrics.instrumentsUsed}</div>
              <div className="text-white/70">Instruments Utilisés</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20">
              <div className="text-3xl font-bold text-yellow-400 mb-2">{procedureMetrics.alertsTriggered}</div>
              <div className="text-white/70">Alertes Déclenchées</div>
            </div>
          </div>

          {/* Score global */}
          <div className="bg-green-500/20 backdrop-blur-md p-6 rounded-xl border border-green-500/30">
            <div className="text-center">
              <div className="text-5xl font-bold text-green-400 mb-2">{procedureMetrics.successRate}%</div>
              <div className="text-green-300 font-semibold text-lg mb-2">Score de Réussite</div>
              <div className="text-green-200 text-sm">Procédure terminée avec succès</div>
            </div>
          </div>
        </div>

        {/* Performances détaillées */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20">
            <h3 className="text-white font-semibold text-lg mb-4">📊 Analyse des Performances</h3>
            <div className="space-y-4">
              {performanceData.map((item, index) => (
                <div key={index}>
                  <div className="flex justify-between text-white mb-1">
                    <span>{item.metric}</span>
                    <span>{item.score}%</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${item.score}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommandations */}
          <div className="bg-blue-500/20 backdrop-blur-md p-6 rounded-xl border border-blue-500/30">
            <h3 className="text-white font-semibold text-lg mb-4">💡 Recommandations</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <span className="text-yellow-400 text-lg">⚡</span>
                <div>
                  <div className="text-white font-medium">Améliorer la vitesse d'exécution</div>
                  <div className="text-white/70 text-sm">Temps moyen par étape: 12.3 min</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-green-400 text-lg">✅</span>
                <div>
                  <div className="text-white font-medium">Excellente gestion des risques</div>
                  <div className="text-white/70 text-sm">3 alertes traitées efficacement</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-blue-400 text-lg">📚</span>
                <div>
                  <div className="text-white font-medium">Poursuivre la formation</div>
                  <div className="text-white/70 text-sm">Score global en progression</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20">
          <h3 className="text-white font-semibold text-lg mb-4">📁 Export et Partage</h3>
          <div className="flex flex-wrap gap-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition-colors flex items-center space-x-2">
              <span>📥</span>
              <span>Exporter Rapport</span>
            </button>
            <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl transition-colors flex items-center space-x-2">
              <span>🎬</span>
              <span>Revoir l'Enregistrement</span>
            </button>
            <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl transition-colors flex items-center space-x-2">
              <span>👨‍⚕️</span>
              <span>Partager avec Mentor</span>
            </button>
            <button 
              onClick={onComplete}
              className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-xl transition-colors flex items-center space-x-2"
            >
              <span>🏁</span>
              <span>Terminer</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PostOpReview