import { useEffect, useMemo, useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { Check, CheckCircle2, Copy, ExternalLink, QrCode, RotateCcw, Trophy, XCircle } from 'lucide-react'
import { ProgressBar, Reveal, SectionTitle, Tag } from './ui.jsx'
import { QUIZ } from '../data/changsha.js'

export function Quiz() {
  const [index, setIndex] = useState(0)
  const [choice, setChoice] = useState(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const question = QUIZ[index]

  const choose = (optionIndex) => {
    if (choice !== null) return
    setChoice(optionIndex)
    if (optionIndex === question.answer) setScore((current) => current + 1)
  }

  const next = () => {
    if (index + 1 >= QUIZ.length) {
      setFinished(true)
      return
    }
    setIndex((current) => current + 1)
    setChoice(null)
  }

  const restart = () => {
    setIndex(0)
    setChoice(null)
    setScore(0)
    setFinished(false)
  }

  return (
    <section className="section quiz-section" id="quiz">
      <div className="section-inner">
        <SectionTitle
          index="16"
          eyebrow="LIVE AUDIENCE QUIZ"
          title="Test what you noticed"
          chinese="观众互动问答"
          description="Six questions, instant feedback and a running score. Designed for a presenter to run with an audience."
        />

        <Reveal className="quiz-layout">
          <div className="quiz-card glass-panel">
            {finished ? (
              <div className="quiz-finished">
                <Trophy size={38} />
                <h3>{score} / {QUIZ.length} correct</h3>
                <p>{score === QUIZ.length ? 'Full marks — you were paying attention.' : 'Restart to try again, or use Present mode to run it with the audience.'}</p>
                <button type="button" className="primary-button" onClick={restart}><RotateCcw size={16} /> Play again</button>
              </div>
            ) : (
              <>
                <div className="quiz-top">
                  <span>QUESTION {String(index + 1).padStart(2, '0')} / {String(QUIZ.length).padStart(2, '0')}</span>
                  <span>SCORE {score}</span>
                </div>
                <ProgressBar value={index + 1} max={QUIZ.length} />
                <h3 className="quiz-question">{question.question}</h3>
                <div className="quiz-options">
                  {question.options.map((option, optionIndex) => {
                    const isAnswer = optionIndex === question.answer
                    const picked = choice === optionIndex
                    const className = choice === null
                      ? ''
                      : isAnswer
                        ? 'is-correct'
                        : picked ? 'is-wrong' : 'is-dim'
                    return (
                      <button
                        type="button"
                        key={option}
                        className={`quiz-option ${className}`}
                        onClick={() => choose(optionIndex)}
                        disabled={choice !== null}
                      >
                        <span className="option-letter">{'ABCD'[optionIndex]}</span>
                        <span>{option}</span>
                        {choice !== null && isAnswer && <CheckCircle2 size={18} />}
                        {choice !== null && picked && !isAnswer && <XCircle size={18} />}
                      </button>
                    )
                  })}
                </div>
                {choice !== null && (
                  <div className="quiz-feedback">
                    <strong>{choice === question.answer ? 'Correct.' : 'Not quite.'}</strong> {question.explanation}
                    <button type="button" className="primary-button small" onClick={next}>
                      {index + 1 === QUIZ.length ? 'See result' : 'Next question'} <Check size={14} />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

          <aside className="quiz-aside">
            <div className="note-card">
              <Tag tone="violet">PRESENTER TIP</Tag>
              <h4>Run it as a live poll</h4>
              <p>Ask the audience to call out A, B, C or D before revealing the answer. The explanation appears immediately after each choice.</p>
              <p>Use <kbd>←</kbd> / <kbd>→</kbd> in presentation mode to move between scenes; the quiz remains available in the main experience.</p>
            </div>
          </aside>
        </Reveal>
      </div>
    </section>
  )
}

export function QRPanel() {
  const url = useMemo(() => {
    if (typeof window === 'undefined') return 'https://example.com/changsha-3d-experience'
    return `${window.location.origin}${window.location.pathname}`
  }, [])
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return undefined
    const timer = setTimeout(() => setCopied(false), 1800)
    return () => clearTimeout(timer)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
    } catch {
      window.prompt('Copy this link:', url)
    }
  }

  return (
    <section className="section qr-section" id="access">
      <div className="section-inner">
        <Reveal className="qr-panel glass-panel">
          <div className="qr-copy">
            <span className="mini-kicker"><QrCode size={13} /> SHARE THE EXPERIENCE</span>
            <h2>Open it on any device</h2>
            <p>Scan this code to open the current experience URL. It works when the project is running on a local network or deployed to a public host.</p>
            <div className="qr-actions">
              <button type="button" className="secondary-button" onClick={copy}>
                {copied ? <Check size={16} /> : <Copy size={16} />} {copied ? 'Copied' : 'Copy link'}
              </button>
              <a className="text-button" href={url} target="_blank" rel="noreferrer">
                Open link <ExternalLink size={14} />
              </a>
            </div>
            <small className="qr-note">{url}</small>
          </div>
          <div className="qr-code-wrap">
            <QRCodeSVG value={url} size={168} bgColor="#081a29" fgColor="#8ff5df" level="M" marginSize={1} />
            <span>SCAN TO OPEN</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
