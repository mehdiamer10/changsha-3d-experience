import { useCallback, useEffect, useRef, useState } from 'react'
import { Info, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { SOUNDSCAPES } from '../../data/experiences.js'

function noiseBuffer(ctx) {
  const buffer = ctx.createBuffer(2, ctx.sampleRate * 2, ctx.sampleRate)
  for (let channel = 0; channel < 2; channel += 1) {
    const data = buffer.getChannelData(channel)
    for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1
  }
  return buffer
}

function buildTexture(ctx, master, id) {
  const nodes = []
  const timers = []
  const noise = ctx.createBufferSource()
  noise.buffer = noiseBuffer(ctx)
  noise.loop = true

  const filter = ctx.createBiquadFilter()
  const gain = ctx.createGain()
  noise.connect(filter)
  filter.connect(gain)
  gain.connect(master)
  noise.start()
  nodes.push(noise)

  if (id === 'river') {
    filter.type = 'lowpass'
    filter.frequency.value = 520
    gain.gain.value = 0.3
    const lfo = ctx.createOscillator()
    const lfoGain = ctx.createGain()
    lfo.frequency.value = 0.16
    lfoGain.gain.value = 190
    lfo.connect(lfoGain)
    lfoGain.connect(filter.frequency)
    lfo.start()
    nodes.push(lfo)
  } else if (id === 'market' || id === 'streets') {
    filter.type = 'bandpass'
    filter.frequency.value = id === 'market' ? 520 : 900
    filter.Q.value = id === 'market' ? 0.8 : 0.6
    gain.gain.value = 0.11
    const murmur = ctx.createOscillator()
    const murmurGain = ctx.createGain()
    murmur.type = 'sine'
    murmur.frequency.value = id === 'market' ? 150 : 105
    murmurGain.gain.value = 0.02
    murmur.connect(murmurGain)
    murmurGain.connect(master)
    murmur.start()
    nodes.push(murmur)
    const pulse = ctx.createOscillator()
    const pulseGain = ctx.createGain()
    pulse.frequency.value = id === 'market' ? 3.2 : 1.4
    pulseGain.gain.value = 0.045
    pulse.connect(pulseGain)
    pulseGain.connect(gain.gain)
    pulse.start()
    nodes.push(pulse)
  } else {
    filter.type = 'lowpass'
    filter.frequency.value = 1100
    gain.gain.value = 0.035
    const tone = ctx.createOscillator()
    const toneGain = ctx.createGain()
    tone.type = 'triangle'
    toneGain.gain.value = 0.045
    tone.connect(toneGain)
    toneGain.connect(master)
    tone.start()
    nodes.push(tone)
    const scale = [261.63, 293.66, 329.63, 392, 440, 392, 329.63, 293.66]
    let step = 0
    timers.push(setInterval(() => {
      tone.frequency.setTargetAtTime(scale[step % scale.length], ctx.currentTime, 0.02)
      step += 1
    }, 620))
  }

  return { nodes, timers }
}

export default function Soundscape() {
  const [active, setActive] = useState(SOUNDSCAPES[0].id)
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(55)
  const [muted, setMuted] = useState(false)
  const ctxRef = useRef(null)
  const masterRef = useRef(null)
  const textureRef = useRef(null)

  const stop = useCallback(() => {
    textureRef.current?.timers.forEach(clearInterval)
    textureRef.current?.nodes.forEach((node) => { try { node.stop() } catch { /* already stopped */ } })
    textureRef.current = null
    ctxRef.current?.close().catch(() => {})
    ctxRef.current = null
    masterRef.current = null
  }, [])

  const start = useCallback(() => {
    stop()
    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    if (!AudioContextClass) return
    const ctx = new AudioContextClass()
    // Do not wait for resume(): some browsers keep the promise pending until
    // an audible device is available. The UI must still reflect the choice.
    ctx.resume().catch(() => {})
    const master = ctx.createGain()
    master.gain.value = muted ? 0 : volume / 100
    master.connect(ctx.destination)
    ctxRef.current = ctx
    masterRef.current = master
    textureRef.current = buildTexture(ctx, master, active)
    setPlaying(true)
  }, [active, muted, stop, volume])

  const toggle = useCallback(() => {
    if (playing) { stop(); setPlaying(false) }
    else start()
  }, [playing, start, stop])

  useEffect(() => () => stop(), [stop])

  useEffect(() => {
    if (masterRef.current && ctxRef.current) {
      masterRef.current.gain.setTargetAtTime(muted ? 0 : volume / 100, ctxRef.current.currentTime, 0.04)
    }
  }, [muted, volume])

  const select = (id) => {
    const wasPlaying = playing
    stop()
    setPlaying(false)
    setActive(id)
    if (wasPlaying) {
      // Rebuild on the next tick so the change follows the user's click.
      setTimeout(() => {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext
        if (!AudioContextClass) return
        const ctx = new AudioContextClass()
        ctx.resume().catch(() => {})
        const master = ctx.createGain()
        master.gain.value = muted ? 0 : volume / 100
        master.connect(ctx.destination)
        ctxRef.current = ctx
        masterRef.current = master
        textureRef.current = buildTexture(ctx, master, id)
        setPlaying(true)
      }, 0)
    }
  }

  const current = SOUNDSCAPES.find((item) => item.id === active)

  return (
    <div className="exp-sound">
      <div className="exp-sound-grid">
        {SOUNDSCAPES.map((item) => (
          <button key={item.id} type="button" className={`exp-sound-card ${item.id === active ? 'is-active' : ''}`} onClick={() => select(item.id)}>
            <span>{item.chinese}</span>
            <strong>{item.name}</strong>
            <p>{item.description}</p>
          </button>
        ))}
      </div>

      <div className="exp-sound-player">
        <button type="button" className="exp-play" onClick={toggle} aria-label={playing ? 'Pause soundscape' : 'Play soundscape'}>
          {playing ? <Pause size={22} fill="currentColor" /> : <Play size={22} fill="currentColor" />}
        </button>
        <div className="exp-sound-copy">
          <span className="mini-kicker">{playing ? 'NOW PLAYING · ORIGINAL SYNTHESIS' : 'READY TO PLAY'}</span>
          <strong>{current.name}</strong>
          <p>{current.note}</p>
        </div>
        <div className="exp-volume">
          <button type="button" onClick={() => setMuted((value) => !value)} aria-label={muted ? 'Unmute' : 'Mute'}>
            {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
          </button>
          <input type="range" min="0" max="100" value={volume} onChange={(event) => setVolume(Number(event.target.value))} aria-label="Soundscape volume" />
          <span>{muted ? 'MUTED' : `${volume}%`}</span>
        </div>
      </div>

      <div className="exp-honesty">
        <Info size={15} />
        <p><strong>No autoplay.</strong> Audio is generated in the browser only after you press play. It is an original Web Audio illustration, not a licensed field recording, and no external audio file is streamed.</p>
      </div>
    </div>
  )
}
