import React from 'react'
import { useAR } from '../../context/ARContext'  // Chemin corrigé

const VitalMonitor = () => {
  const { state } = useAR()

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
  };

  return (
    <div className="absolute right-4 top-20 bg-black/80 backdrop-blur-md border border-blue-500/50 rounded-xl p-4 w-64">
      <h3 className="text-blue-400 font-bold text-sm mb-3 text-center uppercase tracking-wide">
        VITAL SIGNS MONITOR
      </h3>
      
      <div className="space-y-3">
        {/* Heart Rate */}
        <div className="flex justify-between items-center">
          <span className="text-white text-sm flex items-center space-x-2">
            <span>❤️</span>
            <span>Heart Rate</span>
          </span>
          <span className={`font-bold ${getStatusColor(state.vitalSigns.heartRate, 'heartRate')}`}>
            {Math.round(state.vitalSigns.heartRate)} BPM
          </span>
        </div>

        {/* Blood Pressure */}
        <div className="flex justify-between items-center">
          <span className="text-white text-sm flex items-center space-x-2">
            <span>🩸</span>
            <span>BP</span>
          </span>
          <span className="text-green-400 font-bold">{state.vitalSigns.bloodPressure}</span>
        </div>

        {/* Oxygen Saturation */}
        <div className="flex justify-between items-center">
          <span className="text-white text-sm flex items-center space-x-2">
            <span>💨</span>
            <span>SpO₂</span>
          </span>
          <span className={`font-bold ${getStatusColor(state.vitalSigns.spO2, 'spO2')}`}>
            {state.vitalSigns.spO2.toFixed(1)}%
          </span>
        </div>

        {/* Respiratory Rate */}
        <div className="flex justify-between items-center">
          <span className="text-white text-sm flex items-center space-x-2">
            <span>🌬️</span>
            <span>Resp. Rate</span>
          </span>
          <span className={`font-bold ${getStatusColor(state.vitalSigns.respRate, 'respRate')}`}>
            {state.vitalSigns.respRate} /min
          </span>
        </div>

        {/* Temperature */}
        <div className="flex justify-between items-center">
          <span className="text-white text-sm flex items-center space-x-2">
            <span>🌡️</span>
            <span>Temp</span>
          </span>
          <span className="text-green-400 font-bold">{state.vitalSigns.temp}°C</span>
        </div>
      </div>

      {/* Status Bar */}
      <div className="mt-4 p-2 bg-green-500/20 border border-green-500/50 rounded text-center">
        <span className="text-green-400 text-sm font-bold uppercase">
          {state.vitalSigns.status}
        </span>
      </div>
    </div>
  )
}

export default VitalMonitor