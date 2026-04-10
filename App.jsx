import { useState, useEffect, useRef } from 'react'
import { topics } from './topics.js'

const tg = window.Telegram?.WebApp

const FEEDBACK_COLORS = {
  god:  { bg: '#d1fae5', text: '#065f46', border: '#6ee7b7' },
  ok:   { bg: '#fef3c7', text: '#78350f', border: '#fcd34d' },
  fejl: { bg: '#fee2e2', text: '#7f1d1d', border: '#fca5a5' },
  load: { bg: '#f3f4f6', text: '#6b7280', border: '#e5e7eb' },
}

export default function App() {
  const [curT, setCurT]       = useState('A')
  const [curC, setCurC]       = useState(0)
  const [answered, setAnswered] = useState({})
  const [inputs, setInputs]   = useState({})
  const [feedback, setFeedback] = useState(null)
  const [loading, setLoading] = useState(false)
  const [showEx, setShowEx]   = useState(false)
  const taRef = useRef()

  useEffect(() => {
    if (tg) {
      tg.ready()
      tg.expand()
      tg.setHeaderColor('#3B82F6')
    }
  }, [])

  const t   = topics[curT]
  const c   = t.cards[curC]
  const key = curT + '_' + curC

  function selTopic(k) {
    setCurT(k); setCurC(0); setFeedback(null); setShowEx(false)
    if (tg) tg.HapticFeedback?.impactOccurred('light')
  }
  function selCard(i) {
    setCurC(i); setFeedback(null); setShowEx(false)
  }
  function goNext() { if (curC < t.cards.length - 1) selCard(curC + 1) }
  function goPrev() { if (curC > 0) selCard(curC - 1) }

  async function check() {
    const val = (inputs[key] || '').trim()
    if (!val) {
      setFeedback({ score: 'fejl', simple: 'Skriv venligst et spørgsmål først.' })
      return
    }
    setLoading(true)
    setFeedback({ score: 'load', simple: 'AI tjekker dit spørgsmål…' })

    const prompt = `Du er dansklærer. En elev øver sig i at stille spørgsmål på dansk til billeder (modultest.dk niveau A1-A2).

Situation: "${c.scene}"
Tema: "${c.label}"
Elevens spørgsmål: "${val}"

Svar KUN med dette JSON (ingen markdown, ingen forklaringer udenfor JSON):
{
  "score": "god" eller "ok" eller "fejl",
  "relevant": true eller false,
  "grammatik": "1 kort sætning om grammatikken",
  "fejl": "beskriv konkrete fejl, ellers tom streng",
  "forbedring": "korrekt version af spørgsmålet",
  "ros": "kort ros på dansk hvis god, ellers tom streng"
}

Regler:
- "god": korrekt dansk, relevant, spørgsmålstegn til sidst, rigtig ordstilling (hv-ord + verbum + subjekt)
- "ok": forståeligt men har mindre fejl (stavning, mangler stort bogstav, lille ordstillingsfejl)
- "fejl": forkert grammatik, mangler spørgsmålstegn, ikke relevant, ikke dansk`

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 400,
          messages: [{ role: 'user', content: prompt }]
        })
      })
      const data = await res.json()
      const raw  = data.content.map(i => i.text || '').join('')
      const j    = JSON.parse(raw.replace(/```json|```/g, '').trim())
      setAnswered(a => ({ ...a, [key]: j.score }))
      setFeedback(j)
      if (tg) {
        if (j.score === 'god') tg.HapticFeedback?.notificationOccurred('success')
        else if (j.score === 'fejl') tg.HapticFeedback?.notificationOccurred('error')
        else tg.HapticFeedback?.notificationOccurred('warning')
      }
    } catch {
      setFeedback({ score: 'fejl', simple: 'Kunne ikke forbinde til AI. Prøv igen.' })
    }
    setLoading(false)
  }

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); check() }
  }

  const dotColor = (k2) => {
    const s = answered[k2]
    if (!s) return '#d1d5db'
    if (s === 'god') return '#10b981'
    if (s === 'ok')  return '#f59e0b'
    return '#ef4444'
  }

  const col = feedback ? FEEDBACK_COLORS[feedback.score] : null

  const totalDone  = Object.keys(answered).filter(k => k.startsWith(curT)).length
  const totalCards = t.cards.length

  return (
    <div style={{ background: 'var(--tg-bg)', minHeight: '100vh', paddingBottom: 24 }}>

      {/* Header */}
      <div style={{ background: '#3B82F6', padding: '14px 16px 12px', position: 'sticky', top: 0, zIndex: 10 }}>
        <h1 style={{ fontSize: 17, fontWeight: 700, color: '#fff', margin: '0 0 2px' }}>
          Dansk Træner
        </h1>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)', margin: 0 }}>
          Modultest.dk — spørgsmål til billeder
        </p>
      </div>

      <div style={{ padding: '14px 14px 0' }}>

        {/* Topic tabs — horizontal scroll */}
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4, marginBottom: 14, scrollbarWidth: 'none' }}>
          {Object.entries(topics).map(([k, v]) => (
            <button key={k} onClick={() => selTopic(k)} style={{
              flexShrink: 0, fontSize: 13, padding: '7px 14px',
              borderRadius: 20, border: '1.5px solid',
              background: k === curT ? '#3B82F6' : 'var(--tg-secondary-bg)',
              borderColor: k === curT ? '#3B82F6' : 'transparent',
              color: k === curT ? '#fff' : 'var(--tg-hint)',
              fontWeight: k === curT ? 600 : 400,
              transition: 'all .15s',
            }}>
              {v.icon} {k}
            </button>
          ))}
        </div>

        {/* Progress bar */}
        <div style={{ marginBottom: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
            <span style={{ fontSize: 13, color: 'var(--tg-hint)' }}>{t.person}</span>
            <span style={{ fontSize: 13, color: 'var(--tg-hint)' }}>{totalDone}/{totalCards}</span>
          </div>
          <div style={{ height: 4, background: 'var(--tg-secondary-bg)', borderRadius: 999 }}>
            <div style={{ height: '100%', width: `${(totalDone / totalCards) * 100}%`, background: '#3B82F6', borderRadius: 999, transition: 'width .3s' }} />
          </div>
        </div>

        {/* Card dots */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 14, flexWrap: 'wrap' }}>
          {t.cards.map((_, i) => {
            const k2 = curT + '_' + i
            return (
              <button key={i} onClick={() => selCard(i)} style={{
                width: 28, height: 28, borderRadius: 8, border: i === curC ? '2px solid #3B82F6' : '2px solid transparent',
                background: i === curC ? '#EFF6FF' : 'var(--tg-secondary-bg)',
                color: i === curC ? '#1D4ED8' : 'var(--tg-hint)',
                fontSize: 12, fontWeight: 600,
                boxShadow: i === curC ? '0 0 0 1px #3B82F6' : 'none',
                position: 'relative',
              }}>
                {i + 1}
                {answered[k2] && (
                  <span style={{
                    position: 'absolute', top: -4, right: -4,
                    width: 8, height: 8, borderRadius: '50%',
                    background: dotColor(k2),
                    border: '1.5px solid var(--tg-bg)',
                  }} />
                )}
              </button>
            )
          })}
        </div>

        {/* Main card */}
        <div className="fade-in" key={key} style={{
          background: 'var(--tg-secondary-bg)',
          borderRadius: 16, overflow: 'hidden', marginBottom: 12,
        }}>
          {/* Card header */}
          <div style={{ background: '#3B82F6', padding: '12px 16px' }}>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,.7)', fontWeight: 600, letterSpacing: '.05em', textTransform: 'uppercase', marginBottom: 2 }}>
              Kort {curC + 1} af {totalCards}
            </div>
            <div style={{ fontSize: 18, fontWeight: 700, color: '#fff' }}>{c.label}</div>
          </div>

          <div style={{ padding: 16 }}>
            {/* Situation */}
            <div style={{ background: 'var(--tg-bg)', borderRadius: 12, padding: '10px 14px', marginBottom: 14 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--tg-hint)', letterSpacing: '.05em', textTransform: 'uppercase', marginBottom: 4 }}>Situation</div>
              <div style={{ fontSize: 15, color: 'var(--tg-text)', lineHeight: 1.55 }}>{c.scene}</div>
            </div>

            {/* Chips */}
            <div style={{ fontSize: 12, color: 'var(--tg-hint)', marginBottom: 7 }}>Hv-ord som hjælp:</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 14 }}>
              {c.wh.map(w => (
                <span key={w} style={{ fontSize: 12, padding: '4px 11px', borderRadius: 999, background: '#DBEAFE', color: '#1E40AF', fontWeight: 600 }}>{w}</span>
              ))}
              {c.hint.map(h => (
                <span key={h} style={{ fontSize: 12, padding: '4px 11px', borderRadius: 999, background: 'var(--tg-bg)', color: 'var(--tg-hint)', border: '1px solid #e5e7eb' }}>{h}</span>
              ))}
            </div>

            {/* Textarea */}
            <textarea
              ref={taRef}
              value={inputs[key] || ''}
              onChange={e => setInputs(p => ({ ...p, [key]: e.target.value }))}
              onKeyDown={handleKey}
              placeholder="Skriv dit spørgsmål på dansk…"
              rows={2}
              style={{
                width: '100%', fontSize: 16, padding: '10px 12px',
                borderRadius: 12, border: '1.5px solid #d1d5db',
                background: 'var(--tg-bg)', color: 'var(--tg-text)',
                resize: 'none', outline: 'none', marginBottom: 10,
                lineHeight: 1.4,
              }}
            />

            {/* Check button */}
            <button onClick={check} disabled={loading} style={{
              width: '100%', padding: '13px', borderRadius: 12,
              background: loading ? '#93C5FD' : '#3B82F6',
              color: '#fff', fontSize: 16, fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              transition: 'background .15s',
            }}>
              {loading
                ? <><span style={{ width: 16, height: 16, border: '2.5px solid rgba(255,255,255,.4)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin .7s linear infinite', display: 'inline-block' }} /> Tjekker…</>
                : 'Tjek spørgsmål ✓'
              }
            </button>

            {/* Feedback */}
            {feedback && col && (
              <div className="fade-in" style={{
                marginTop: 12, padding: '12px 14px', borderRadius: 12,
                background: col.bg, color: col.text, border: `1px solid ${col.border}`,
                fontSize: 14, lineHeight: 1.6,
              }}>
                {feedback.simple ? (
                  <span>{feedback.simple}</span>
                ) : (
                  <>
                    <div style={{ fontWeight: 700, fontSize: 15, marginBottom: feedback.grammatik ? 8 : 0 }}>
                      {feedback.score === 'god'
                        ? (feedback.ros || '✓ Godt spørgsmål!')
                        : feedback.score === 'ok'
                        ? '~ Næsten rigtigt!'
                        : '✗ Prøv igen'}
                      {!feedback.relevant && ' (passer ikke til temaet)'}
                    </div>
                    {feedback.grammatik && (
                      <div style={{ borderTop: `1px solid ${col.border}`, paddingTop: 8, marginTop: 8 }}>
                        <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.05em', opacity: .7, marginBottom: 3 }}>Grammatik</div>
                        {feedback.grammatik}
                      </div>
                    )}
                    {feedback.fejl && (
                      <div style={{ borderTop: `1px solid ${col.border}`, paddingTop: 8, marginTop: 8 }}>
                        <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.05em', opacity: .7, marginBottom: 3 }}>Fejl</div>
                        {feedback.fejl}
                      </div>
                    )}
                    {feedback.forbedring && feedback.score !== 'god' && (
                      <div style={{ borderTop: `1px solid ${col.border}`, paddingTop: 8, marginTop: 8 }}>
                        <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.05em', opacity: .7, marginBottom: 3 }}>Bedre version</div>
                        <strong style={{ fontSize: 15 }}>{feedback.forbedring}</strong>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}

            {/* Examples toggle */}
            <button onClick={() => setShowEx(v => !v)} style={{
              marginTop: 12, fontSize: 13, color: 'var(--tg-link)',
              background: 'none', border: 'none', padding: '4px 0',
            }}>
              {showEx ? '▲ Skjul eksempler' : '▼ Vis eksempler'}
            </button>
            {showEx && (
              <div className="fade-in" style={{ marginTop: 6, background: 'var(--tg-bg)', borderRadius: 10, padding: '8px 12px' }}>
                {c.examples.map((ex, i) => (
                  <div key={i} style={{
                    fontSize: 13, color: 'var(--tg-hint)', padding: '5px 0',
                    borderBottom: i < c.examples.length - 1 ? '1px solid #f3f4f6' : 'none',
                  }}>
                    <strong style={{ color: 'var(--tg-text)' }}>→</strong> {ex}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={goPrev} disabled={curC === 0} style={{
            flex: 1, padding: '12px', borderRadius: 12,
            background: 'var(--tg-secondary-bg)', color: 'var(--tg-text)',
            fontSize: 15, fontWeight: 500, opacity: curC === 0 ? .4 : 1,
          }}>← Forrige</button>
          <button onClick={goNext} disabled={curC === t.cards.length - 1} style={{
            flex: 1, padding: '12px', borderRadius: 12,
            background: curC === t.cards.length - 1 ? 'var(--tg-secondary-bg)' : '#10B981',
            color: curC === t.cards.length - 1 ? 'var(--tg-hint)' : '#fff',
            fontSize: 15, fontWeight: 600,
            opacity: curC === t.cards.length - 1 ? .4 : 1,
          }}>Næste →</button>
        </div>
      </div>
    </div>
  )
}
