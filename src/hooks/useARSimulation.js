import { useState, useCallback } from 'react'

export const useARSimulation = () => {
  const [simulationState, setSimulationState] = useState({
    isRunning: false,
    step: 0,
    vitalSigns: {
      heartRate: 78,
      temperature: 36.8,
      respiratoryRate: 16,
      bloodPressure: '120/80'
    }
  })

  const startSimulation = useCallback(() => {
    setSimulationState(prev => ({ ...prev, isRunning: true }))
  }, [])

  const stopSimulation = useCallback(() => {
    setSimulationState(prev => ({ ...prev, isRunning: false }))
  }, [])

  const nextStep = useCallback(() => {
    setSimulationState(prev => ({
      ...prev,
      step: prev.step + 1,
      vitalSigns: {
        ...prev.vitalSigns,
        heartRate: prev.vitalSigns.heartRate + Math.floor(Math.random() * 3) - 1
      }
    }))
  }, [])

  return {
    simulationState,
    startSimulation,
    stopSimulation,
    nextStep
  }
}