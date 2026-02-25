import { useState, useRef, useCallback } from 'react'
import { Howl } from 'howler'

export const useAudio = () => {
  const [audioEnabled, setAudioEnabled] = useState(true)
  const sounds = useRef(new Map())

  // Précharger les sons
  const loadSounds = useCallback(() => {
    const soundConfigs = {
      alert: {
        src: ['/assets/alert-sound.mp3'],
        volume: 0.7,
        preload: true
      },
      confirmation: {
        src: ['/assets/confirmation-beep.mp3'],
        volume: 0.5,
        preload: true
      },
      haptic: {
        src: ['/assets/haptic-feedback.mp3'],
        volume: 0.3,
        preload: true
      },
      mentor: {
        src: ['/assets/mentor-connect.mp3'],
        volume: 0.6,
        preload: true
      }
    }

    Object.entries(soundConfigs).forEach(([key, config]) => {
      sounds.current.set(key, new Howl(config))
    })
  }, [])

  const playSound = useCallback((soundName, options = {}) => {
    if (!audioEnabled) return

    const sound = sounds.current.get(soundName)
    if (sound) {
      if (options.volume) sound.volume(options.volume)
      if (options.rate) sound.rate(options.rate)
      
      sound.play()
    }
  }, [audioEnabled])

  const stopSound = useCallback((soundName) => {
    const sound = sounds.current.get(soundName)
    if (sound) {
      sound.stop()
    }
  }, [])

  const setVolume = useCallback((soundName, volume) => {
    const sound = sounds.current.get(soundName)
    if (sound) {
      sound.volume(volume)
    }
  }, [])

  const toggleAudio = useCallback(() => {
    setAudioEnabled(prev => !prev)
  }, [])

  return {
    audioEnabled,
    playSound,
    stopSound,
    setVolume,
    toggleAudio,
    loadSounds
  }
}