import React from 'react'
import { patients } from '../../data/patients'

const PatientSelection = ({ onPatientSelect }) => {
  const handlePatientSelect = (patient) => {
    console.log('Patient sélectionné:', patient)
    onPatientSelect(patient)
  }

  return (
    <div className="w-full h-full bg-gray-900 p-8 overflow-auto">
      <div className="max-w-6xl mx-auto">
        {/* En-tête */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Sélection du Patient</h1>
          <p className="text-white/70">Choisissez un patient pour commencer la planification chirurgicale</p>
        </div>

        {/* Liste des patients */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {patients.map(patient => (
            <div 
              key={patient.id}
              className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20 hover:border-blue-500/50 transition-all duration-300 hover:scale-105 cursor-pointer group"
              onClick={() => handlePatientSelect(patient)}
            >
              {/* En-tête de la carte */}
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-semibold text-lg">{patient.name}</h3>
                <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  patient.priority === 'high' 
                    ? 'bg-red-500/20 text-red-300 border border-red-500/30'
                    : patient.priority === 'medium'
                    ? 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30'
                    : 'bg-green-500/20 text-green-300 border border-green-500/30'
                }`}>
                  {patient.priority === 'high' ? 'URGENT' : patient.priority === 'medium' ? 'MOYEN' : 'ÉLECTIF'}
                </div>
              </div>

              {/* Informations patient */}
              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span className="text-white/60">Âge:</span>
                  <span className="text-white font-medium">{patient.age} ans</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Sexe:</span>
                  <span className="text-white font-medium">{patient.gender}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Poids:</span>
                  <span className="text-white font-medium">{patient.weight} kg</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Allergies:</span>
                  <span className="text-white font-medium">{patient.allergies || 'Aucune'}</span>
                </div>
              </div>

              {/* Procédure */}
              <div className="bg-blue-500/20 p-3 rounded-lg border border-blue-500/30">
                <div className="text-blue-300 font-semibold text-sm mb-1">Procédure Planifiée</div>
                <div className="text-white text-sm">{patient.procedure}</div>
              </div>

              {/* Bouton d'action */}
              <button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors group-hover:bg-blue-700">
                Charger les Scans
              </button>
            </div>
          ))}
        </div>

        {/* Actions globales */}
        <div className="mt-8 flex justify-center space-x-4">
          <button className="bg-white/20 hover:bg-white/30 text-white px-6 py-3 rounded-xl transition-colors">
            + Nouveau Patient
          </button>
          <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl transition-colors">
            Importer DICOM
          </button>
        </div>
      </div>
    </div>
  )
}

export default PatientSelection