import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowUpRight, Bot, Check, Database, KeyRound, Search, Send, Settings2,
  Sparkles, Trash2, UserRound, X,
} from 'lucide-react'
import { Reveal, SectionTitle, Tag } from './ui.jsx'
import { answerFromKnowledge, KNOWLEDGE_DOCS, searchKnowledge, SUGGESTED_QUESTIONS } from '../data/knowledge.js'

const PROXY_URL = import.meta.env.VITE_AI_PROXY_URL || ''

function SourceList({ sources }) {
  if (!sources?.length) return null
  return (
    <div className="message-sources">
      <span>SOURCES</span>
      {sources.map((source) => (
        <a key={source.id} href={source.url} target="_blank" rel="noreferrer">
          {source.label} <ArrowUpRight size={10} />
        </a>
      ))}
    </div>
  )
}

function RelatedDocs({ docs }) {
  if (!docs?.length) return null
  return (
    <div className="message-related">
      {docs.slice(0, 3).map((doc) => (
        <a key={`${doc.type}-${doc.id}`} href={doc.href}>
          <span>{doc.type}</span> {doc.title}
        </a>
      ))}
    </div>
  )
}

export default function AIAssistant() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hello. I am the Changsha city guide. I answer from the same verified content database as the Atlas, Food Explorer and History sections — not from a generic model. Ask about a place, a dish, a tradition, a period or a route.',
      sources: [],
      docs: [],
    },
  ])
  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState(false)
  const [mode, setMode] = useState(PROXY_URL ? 'api' : 'demo')
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('cs3d-api-key') || '')
  const [baseUrl, setBaseUrl] = useState(() => localStorage.getItem('cs3d-api-base') || 'https://api.openai.com/v1')
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [draftKey, setDraftKey] = useState(apiKey)
  const [draftBase, setDraftBase] = useState(baseUrl)
  const [kbQuery, setKbQuery] = useState('')
  const endRef = useRef(null)

  const kbResults = useMemo(() => (kbQuery.trim() ? searchKnowledge(kbQuery, 6) : []), [kbQuery])

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [messages, thinking])

  const askRemote = async (question) => {
    if (PROXY_URL) {
      const response = await fetch(PROXY_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }),
      })
      if (!response.ok) throw new Error(`Backend returned ${response.status}`)
      const data = await response.json()
      const text = data?.answer || data?.text
      if (!text) throw new Error('Empty backend response')
      return { answer: text, sources: [], docs: [] }
    }

    const response = await fetch(`${baseUrl.replace(/\/$/, '')}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content:
              'You are a concise educational guide about Changsha, China. Use only these verified notes when relevant: Changsha is the capital of Hunan on the Xiang River; 2020 census population 10,047,914; area 11,819 km²; Yuelu Academy founded 976; Orange Isle is about 5 km long in the Xiang River; Hunan Museum holds the Mawangdui collection; local food includes stinky tofu, rice noodles, steamed fish head and spicy crayfish. Clearly say when you do not know something. Answer in English.',
          },
          { role: 'user', content: question },
        ],
        max_tokens: 260,
      }),
    })

    if (!response.ok) throw new Error(`API returned ${response.status}`)
    const data = await response.json()
    const text = data?.choices?.[0]?.message?.content
    if (!text) throw new Error('Empty API response')
    return { answer: text, sources: [], docs: [] }
  }

  const send = async (text) => {
    const question = text.trim()
    if (!question || thinking) return
    setInput('')
    setMessages((current) => [...current, { role: 'user', text: question }])
    setThinking(true)

    let reply
    if (mode === 'api' && (PROXY_URL || apiKey)) {
      try {
        reply = await askRemote(question)
      } catch (error) {
        const local = answerFromKnowledge(question)
        reply = {
          ...local,
          answer: `The external AI request failed (${error.message}). Falling back to the local knowledge base.\n\n${local.answer}`,
        }
      }
    } else {
      await new Promise((resolve) => setTimeout(resolve, 320))
      reply = answerFromKnowledge(question)
    }

    setMessages((current) => [...current, { role: 'assistant', ...reply, text: reply.text || reply.answer }])
    setThinking(false)
  }

  const saveSettings = () => {
    setApiKey(draftKey.trim())
    setBaseUrl(draftBase.trim() || 'https://api.openai.com/v1')
    if (draftKey.trim()) localStorage.setItem('cs3d-api-key', draftKey.trim())
    else localStorage.removeItem('cs3d-api-key')
    localStorage.setItem('cs3d-api-base', draftBase.trim() || 'https://api.openai.com/v1')
    setMode(draftKey.trim() ? 'api' : 'demo')
    setSettingsOpen(false)
  }

  const clearSettings = () => {
    setApiKey('')
    setDraftKey('')
    setMode('demo')
    localStorage.removeItem('cs3d-api-key')
  }

  return (
    <section className="section assistant-section" id="assistant">
      <div className="section-inner">
        <SectionTitle
          index="14"
          eyebrow="INTERACTIVE AI GUIDE"
          title="Ask the city guide"
          chinese="AI 城市助手"
          description="A grounded local assistant with citations. It retrieves from the Atlas, food, culture, history and modern-city database. An external model is optional and never required."
        />

        <Reveal className="assistant-layout">
          <div className="assistant-chat glass-panel">
            <div className="chat-header">
              <div className="chat-avatar"><Bot size={19} /></div>
              <div>
                <strong>Changsha Guide</strong>
                <span>{PROXY_URL ? 'Secure backend configured' : mode === 'api' && apiKey ? 'Bring-your-own-key mode' : `Demo mode · ${KNOWLEDGE_DOCS.length} grounded entries`}</span>
              </div>
              <div className="chat-header-actions">
                <Tag tone={(PROXY_URL || (mode === 'api' && apiKey)) ? 'amber' : 'cyan'}>
                  {PROXY_URL ? 'SECURE BACKEND' : mode === 'api' && apiKey ? 'EXTERNAL AI' : 'GROUNDED DEMO'}
                </Tag>
                <button type="button" onClick={() => setSettingsOpen((value) => !value)} aria-label="AI settings">
                  <Settings2 size={17} />
                </button>
              </div>
            </div>

            {settingsOpen && (
              <div className="ai-settings">
                <p>
                  No API key is included in this project. Demo mode is fully local and cites the content database.
                  If you want live model answers, paste your own OpenAI-compatible key. It is stored only in this
                  browser’s local storage and sent directly to the endpoint below. Use a trusted device.
                </p>
                <label>
                  API base URL
                  <input value={draftBase} onChange={(event) => setDraftBase(event.target.value)} spellCheck="false" />
                </label>
                <label>
                  API key
                  <input type="password" value={draftKey} onChange={(event) => setDraftKey(event.target.value)} placeholder="sk-…" autoComplete="off" />
                </label>
                <div className="ai-settings-actions">
                  <button type="button" className="primary-button small" onClick={saveSettings}><Check size={14} /> Save</button>
                  <button type="button" className="secondary-button small" onClick={clearSettings}><Trash2 size={14} /> Clear key</button>
                  <button type="button" className="text-button" onClick={() => setSettingsOpen(false)}><X size={14} /> Close</button>
                </div>
              </div>
            )}

            <div className="chat-messages">
              {messages.map((message, index) => (
                <div key={`${index}-${message.role}`} className={`chat-message ${message.role}`}>
                  <span className="message-icon">{message.role === 'assistant' ? <Bot size={15} /> : <UserRound size={15} />}</span>
                  <div className="message-bubble">
                    {message.text}
                    {message.role === 'assistant' && (
                      <>
                        <RelatedDocs docs={message.docs} />
                        <SourceList sources={message.sources} />
                      </>
                    )}
                  </div>
                </div>
              ))}
              {thinking && (
                <div className="chat-message assistant">
                  <span className="message-icon"><Bot size={15} /></span>
                  <div className="message-bubble typing"><i /><i /><i /></div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            <div className="quick-prompts">
              {SUGGESTED_QUESTIONS.slice(0, 4).map((prompt) => (
                <button key={prompt} type="button" onClick={() => send(prompt)}>{prompt}</button>
              ))}
            </div>

            <form
              className="chat-form"
              onSubmit={(event) => { event.preventDefault(); send(input) }}
            >
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about Changsha in English…"
                aria-label="Ask about Changsha"
              />
              <button type="submit" className="primary-button small" disabled={!input.trim() || thinking}>
                <Send size={15} /> Send
              </button>
            </form>
          </div>

          <aside className="assistant-notes">
            <div className="note-card">
              <Database size={20} />
              <h4>Grounded by design</h4>
              <p><strong>Demo mode</strong> retrieves from {KNOWLEDGE_DOCS.length} entries built from the Atlas, food, culture, history and modern-city modules. It cites sources and never invents a statistic.</p>
              <p><strong>External mode</strong> is opt-in. Your key stays in your browser and is not present in the source code.</p>
              <p><strong>Secure backend</strong> mode is used when <code>VITE_AI_PROXY_URL</code> is configured; the browser never handles a secret.</p>
            </div>

            <div className="note-card kb-card">
              <span className="mini-kicker"><Search size={13} /> SEARCHABLE KNOWLEDGE BASE</span>
              <label className="kb-search">
                <Search size={14} />
                <input
                  value={kbQuery}
                  onChange={(event) => setKbQuery(event.target.value)}
                  placeholder="Search the whole city database…"
                  aria-label="Search the knowledge base"
                />
              </label>
              {kbQuery && (
                <div className="kb-results">
                  {kbResults.length ? kbResults.map((doc) => (
                    <a key={`${doc.type}-${doc.id}`} href={doc.href}>
                      <span>{doc.type}</span>
                      <strong>{doc.title}</strong>
                      <small>{doc.subtitle}</small>
                    </a>
                  )) : <p className="kb-empty">No entry matches “{kbQuery}”. Try “temple”, “noodles”, “academy” or “metro”.</p>}
                </div>
              )}
              {!kbQuery && <p className="kb-hint">Search places, dishes, traditions, periods and transport.</p>}
            </div>

            <div className="note-card">
              <KeyRound size={20} />
              <h4>Good questions</h4>
              <ul>
                <li>What happened at Mawangdui?</li>
                <li>Why is Yuelu Academy important?</li>
                <li>What makes Hunan food different?</li>
                <li>How do I spend one day in Changsha?</li>
              </ul>
              <Sparkles size={14} className="note-spark" />
            </div>
          </aside>
        </Reveal>
      </div>
    </section>
  )
}
