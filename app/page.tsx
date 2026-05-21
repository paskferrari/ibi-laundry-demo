'use client'
import { useState } from 'react'

function VideoPlayer() {
  const [playing, setPlaying] = useState(false)
  return (
    <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9', background: '#0a1a0d', borderRadius: 12, overflow: 'hidden' }}>
      {!playing ? (
        <button
          onClick={() => setPlaying(true)}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: 'none', cursor: 'pointer' }}
        >
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, #0d2814, #0a1a0d)' }} />
          <div style={{ position: 'relative', width: 52, height: 52, borderRadius: '50%', background: '#FAFAF7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg viewBox="0 0 24 24" fill="#0E1A10" style={{ width: 22, height: 22, marginLeft: 3 }}>
              <path d="M5 3l14 9-14 9V3z"/>
            </svg>
          </div>
          <div style={{ position: 'absolute', bottom: 12, left: 14, fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.15em' }}>
            62 SEC
          </div>
        </button>
      ) : (
        <video src="/video.mp4" controls autoPlay style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      )}
    </div>
  )
}

export default function LandingPage() {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#0E1A10',
      color: '#FAFAF7',
      fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
      WebkitFontSmoothing: 'antialiased',
    }}>

      {/* Ghost number */}
      <div style={{ position: 'fixed', top: 0, right: 0, zIndex: 0, pointerEvents: 'none', userSelect: 'none', overflow: 'hidden' }} aria-hidden>
        <div style={{ fontSize: 'clamp(160px, 38vw, 340px)', fontWeight: 800, color: 'rgba(255,255,255,0.025)', lineHeight: 1, letterSpacing: '-0.04em', transform: 'translate(10%, -8%)' }}>1.000</div>
      </div>

      <div style={{ position: 'relative', zIndex: 1, maxWidth: 480, margin: '0 auto', padding: '0 20px' }}>

        {/* Header */}
        <header style={{ display: 'flex', alignItems: 'center', gap: 10, paddingTop: 28 }}>
          <img src="/logo.svg" alt="IBI Laundry" style={{ width: 28, height: 28, borderRadius: 8, flexShrink: 0 }} />
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.22em', color: 'rgba(250,250,247,0.4)' }}>
            IBI LAUNDRY APP
          </span>
          <div style={{ marginLeft: 'auto' }}>
            <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', color: '#5dd48a', background: 'rgba(93,212,138,0.12)', border: '1px solid rgba(93,212,138,0.2)', padding: '3px 10px', borderRadius: 20 }}>
              DEMO
            </span>
          </div>
        </header>

        {/* Hero */}
        <section style={{ paddingTop: 40, paddingBottom: 24 }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.15em', color: '#D4960A', marginBottom: 18 }}>
            FORO ITALICO · 2–17 MAGGIO 2026
          </div>
          <h1 style={{ fontSize: 'clamp(38px, 10vw, 56px)', fontWeight: 800, lineHeight: 1.0, letterSpacing: '-0.03em', color: '#FAFAF7', margin: 0 }}>
            Non una<br />promessa.<br />
            <span style={{ color: '#5dd48a' }}>Una stagione<br />già fatta.</span>
          </h1>
          <p style={{ marginTop: 20, fontSize: 15, lineHeight: 1.7, color: 'rgba(250,250,247,0.5)', maxWidth: '34ch' }}>
            Il sistema ha girato in produzione al Foro Italico per 16 giorni. Dati reali, flusso calibrato, 10 operatori formati.
          </p>
        </section>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', borderTop: '1px solid rgba(255,255,255,0.1)', borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: 28 }}>
          {[
            { n: '1.000', l: 'pacchi' },
            { n: '~400',  l: 'persone' },
            { n: '47',    l: 'sessioni' },
          ].map(({ n, l }, i) => (
            <div key={l} style={{ padding: '18px 0', textAlign: 'center', borderRight: i < 2 ? '1px solid rgba(255,255,255,0.1)' : undefined }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: '#5dd48a', lineHeight: 1 }}>{n}</div>
              <div style={{ marginTop: 5, fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' as const, color: 'rgba(250,250,247,0.4)' }}>{l}</div>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div style={{ display: 'flex', flexDirection: 'column' as const, gap: 10, paddingBottom: 64 }}>

          {/* Demo live */}
          <a href="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: 14, borderRadius: 18, padding: '15px 16px', background: '#1C6E3A', textDecoration: 'none' }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, flexShrink: 0, background: 'rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="#FAFAF7" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18 }}>
                <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
                <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
              </svg>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ color: '#FAFAF7', fontWeight: 800, fontSize: 15 }}>Demo live</div>
              <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: 12, marginTop: 2 }}>848 pacchi reali · dati IBI 2026</div>
            </div>
            <svg viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18, flexShrink: 0 }}>
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>

          {/* Pitch deck */}
          <a href="/deck.html" target="_blank" rel="noopener" style={{ display: 'flex', alignItems: 'center', gap: 14, borderRadius: 18, padding: '15px 16px', background: '#162a1c', border: '1px solid rgba(255,255,255,0.12)', textDecoration: 'none' }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, flexShrink: 0, background: 'rgba(212,150,10,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="#D4960A" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18 }}>
                <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>
              </svg>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ color: '#FAFAF7', fontWeight: 800, fontSize: 15 }}>Deck — 11 slide</div>
              <div style={{ color: 'rgba(250,250,247,0.55)', fontSize: 12, marginTop: 2 }}>Proposta commerciale IBI 2027+</div>
            </div>
            <svg viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18, flexShrink: 0 }}>
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/>
            </svg>
          </a>

          {/* Video */}
          <div style={{ borderRadius: 18, overflow: 'hidden', background: '#132118', border: '1px solid rgba(255,255,255,0.1)' }}>
            <div style={{ padding: '14px 16px 12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <span style={{ color: '#FAFAF7', fontWeight: 800, fontSize: 15 }}>Pitch video</span>
                <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', color: 'rgba(250,250,247,0.4)' }}>62 SEC</span>
              </div>
              <VideoPlayer />
            </div>
            <div style={{ padding: '10px 16px 14px', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
              <p style={{ fontSize: 12, color: 'rgba(250,250,247,0.45)', lineHeight: 1.5, margin: 0 }}>
                Il sistema in azione al Foro Italico.
              </p>
            </div>
          </div>

          {/* Quote */}
          <div style={{ padding: '16px 2px 8px' }}>
            <p style={{ fontSize: 13, lineHeight: 1.65, fontStyle: 'italic', color: 'rgba(250,250,247,0.3)', margin: 0 }}>
              "La domanda è solo se farlo diventare un'infrastruttura ufficiale."
            </p>
          </div>

        </div>
      </div>
    </div>
  )
}
