import { useEffect, useState } from 'react'
import { Info, Volume2, VolumeX } from 'lucide-react'
import { LOCAL_PHRASES } from '../../data/experiences.js'

export default function LocalSpeech() {
  const [speaking, setSpeaking] = useState(null)
  const [voices, setVoices] = useState([])
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window

  useEffect(() => {
    if (!supported) return undefined
    const load = () => setVoices(window.speechSynthesis.getVoices())
    load()
    window.speechSynthesis.addEventListener?.('voiceschanged', load)
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', load)
      window.speechSynthesis.cancel()
    }
  }, [supported])

  const chineseVoice = voices.find((voice) => voice.lang?.toLowerCase().startsWith('zh')) || null

  const speak = (phrase) => {
    if (!supported) return
    window.speechSynthesis.cancel()
    if (speaking === phrase.chinese) { setSpeaking(null); return }
    const utterance = new SpeechSynthesisUtterance(phrase.chinese)
    utterance.lang = 'zh-CN'
    utterance.rate = 0.82
    if (chineseVoice) utterance.voice = chineseVoice
    utterance.onend = () => setSpeaking(null)
    utterance.onerror = () => setSpeaking(null)
    setSpeaking(phrase.chinese)
    window.speechSynthesis.speak(utterance)
  }

  return (
    <div className="exp-speech">
      <div className="exp-speech-head">
        <div>
          <span className="mini-kicker">SPEAK LIKE A LOCAL</span>
          <h3>Chinese characters, pinyin and meaning</h3>
          <p>Press a phrase to hear it pronounced. Playback uses your browser’s Chinese voice when one is installed.</p>
        </div>
        <div className={`exp-voice-status ${chineseVoice ? 'is-ready' : ''}`}>
          {chineseVoice ? <Volume2 size={15} /> : <VolumeX size={15} />}
          {chineseVoice ? `Chinese voice: ${chineseVoice.name}` : 'No Chinese voice installed — pinyin remains visible'}
        </div>
      </div>

      <div className="exp-speech-grid">
        {LOCAL_PHRASES.map((phrase) => (
          <div key={phrase.chinese} className="exp-speech-card">
            <span className="exp-speech-kind">{phrase.kind}</span>
            <button type="button" className="exp-speak-button" onClick={() => speak(phrase)} disabled={!supported} aria-label={`Pronounce ${phrase.chinese}`}>
              <Volume2 size={16} />
            </button>
            <strong className="exp-speech-hanzi">{phrase.chinese}</strong>
            <span className="exp-speech-pinyin">{phrase.pinyin}</span>
            <span className="exp-speech-english">{phrase.english}</span>
          </div>
        ))}
      </div>

      <div className="exp-honesty">
        <Info size={15} />
        <p><strong>Accessibility:</strong> audio starts only when you press a button. If the browser has no Mandarin voice, the Chinese characters, pinyin and English translation remain fully readable and no false pronunciation is claimed.</p>
      </div>
    </div>
  )
}
