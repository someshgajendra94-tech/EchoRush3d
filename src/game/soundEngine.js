import * as THREE from 'three'

class SoundSynth {
    constructor() {
        this.audioCtx = new (window.AudioContext || window.webkitAudioContext)()
        this.masterGain = this.audioCtx.createGain()
        this.masterGain.connect(this.audioCtx.destination)
        this.masterGain.gain.value = 0.5
    }

    playNote(freq, type = 'sine', duration = 0.3) {
        const osc = this.audioCtx.createOscillator()
        const gain = this.audioCtx.createGain()

        osc.type = type
        osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime)

        gain.gain.setValueAtTime(0, this.audioCtx.currentTime)
        gain.gain.linearRampToValueAtTime(0.5, this.audioCtx.currentTime + 0.05)
        gain.gain.exponentialRampToValueAtTime(0.0001, this.audioCtx.currentTime + duration)

        osc.connect(gain)
        gain.connect(this.masterGain)

        osc.start()
        osc.stop(this.audioCtx.currentTime + duration)
    }

    playChord(freqs, duration = 0.5) {
        freqs.forEach(f => this.playNote(f, 'sine', duration))
    }

    playFail() {
        this.playNote(180, 'square', 0.4)
    }

    playWin() {
        this.playChord([523, 659, 784], 0.5)
    }
}

export const soundEngine = new SoundSynth()
