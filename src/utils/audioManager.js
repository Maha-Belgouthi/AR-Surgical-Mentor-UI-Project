import { Howl } from 'howler'
import { AUDIO_CONFIG } from './constants'

class AudioManager {
  constructor() {
    this.sounds = new Map()
    this.masterVolume = AUDIO_CONFIG.VOLUME.MASTER
    this.enabled = true
    
    this.loadSounds()
  }

  loadSounds() {
    // Sons simulés - en production, charger depuis les assets
    const soundDefinitions = {
      alert: {
        url: AUDIO_CONFIG.SOUNDS.ALERT,
        volume: AUDIO_CONFIG.VOLUME.ALERTS,
        loop: false
      },
      confirmation: {
        url: AUDIO_CONFIG.SOUNDS.CONFIRMATION,
        volume: AUDIO_CONFIG.VOLUME.FEEDBACK,
        loop: false
      },
      haptic: {
        url: AUDIO_CONFIG.SOUNDS.HAPTIC,
        volume: AUDIO_CONFIG.VOLUME.FEEDBACK,
        loop: false
      },
      mentor: {
        url: AUDIO_CONFIG.SOUNDS.MENTOR,
        volume: AUDIO_CONFIG.VOLUME.MENTOR,
        loop: false
      },
      success: {
        url: AUDIO_CONFIG.SOUNDS.SUCCESS,
        volume: AUDIO_CONFIG.VOLUME.FEEDBACK,
        loop: false
      }
    }

    Object.entries(soundDefinitions).forEach(([key, config]) => {
      // En développement, on simule les sons avec des oscillateurs
      // En production, charger les fichiers audio réels
      this.sounds.set(key, {
        play: () => this.playSimulatedSound(key, config),
        stop: () => this.stopSound(key),
        volume: (vol) => this.setVolume(key, vol)
      })
    })
  }

  playSimulatedSound(soundName, config) {
    if (!this.enabled) return

    try {
      // Simulation avec Web Audio API
      const audioContext = new (window.AudioContext || window.webkitAudioContext)()
      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()

      oscillator.connect(gainNode)
      gainNode.connect(audioContext.destination)

      // Configuration basée sur le type de son
      const soundConfig = this.getSoundConfig(soundName)
      oscillator.type = soundConfig.type
      oscillator.frequency.setValueAtTime(soundConfig.frequency, audioContext.currentTime)
      
      gainNode.gain.setValueAtTime(0, audioContext.currentTime)
      gainNode.gain.linearRampToValueAtTime(
        config.volume * this.masterVolume, 
        audioContext.currentTime + 0.1
      )
      gainNode.gain.exponentialRampToValueAtTime(
        0.01, 
        audioContext.currentTime + soundConfig.duration
      )

      oscillator.start(audioContext.currentTime)
      oscillator.stop(audioContext.currentTime + soundConfig.duration)

    } catch (error) {
      console.warn('Audio context non supporté:', error)
    }
  }

  getSoundConfig(soundName) {
    const configs = {
      alert: { type: 'sawtooth', frequency: 800, duration: 1.0 },
      confirmation: { type: 'sine', frequency: 600, duration: 0.3 },
      haptic: { type: 'square', frequency: 150, duration: 0.5 },
      mentor: { type: 'sine', frequency: 440, duration: 0.8 },
      success: { type: 'sine', frequency: 800, duration: 0.5 }
    }
    return configs[soundName] || configs.confirmation
  }

  stopSound(soundName) {
    const sound = this.sounds.get(soundName)
    if (sound && sound.howl) {
      sound.howl.stop()
    }
  }

  setVolume(soundName, volume) {
    const sound = this.sounds.get(soundName)
    if (sound && sound.howl) {
      sound.howl.volume(volume * this.masterVolume)
    }
  }

  setMasterVolume(volume) {
    this.masterVolume = Math.max(0, Math.min(1, volume))
    // Mettre à jour le volume de tous les sons
    this.sounds.forEach(sound => {
      if (sound.howl) {
        sound.howl.volume(sound.volume * this.masterVolume)
      }
    })
  }

  toggleEnabled() {
    this.enabled = !this.enabled
    return this.enabled
  }

  play(soundName, options = {}) {
    const sound = this.sounds.get(soundName)
    if (sound) {
      if (options.volume !== undefined) {
        this.setVolume(soundName, options.volume)
      }
      sound.play()
    }
  }

  // Méthodes utilitaires pour des scénarios spécifiques
  playProximityAlert(distance) {
    if (distance <= 1.0) {
      this.play('alert', { volume: 1.0 })
    } else if (distance <= 3.0) {
      this.play('alert', { volume: 0.5 })
    }
  }

  playProcedureStepComplete() {
    this.play('success')
  }

  playMentorConnection() {
    this.play('mentor')
  }
}

// Instance singleton
export const audioManager = new AudioManager()
export default audioManager