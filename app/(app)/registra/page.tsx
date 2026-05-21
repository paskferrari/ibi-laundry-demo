'use client'
import { useState, useMemo } from 'react'
import { players } from '@/lib/real-data'

type Step = 'player' | 'confirm' | 'done'

function generateCode() {
  return 'IBI-' + String(Math.floor(Math.random() * 9000) + 1000)
}

export default function RegistraPage() {
  const [step, setStep] = useState<Step>('player')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<typeof players[0] | null>(null)
  const [location, setLocation] = useState<'PM' | 'CM'>('CM')
  const [session, setSession] = useState<'mattina' | 'mezzogiorno' | 'sera'>('mattina')
  const [code] = useState(generateCode)

  const filtered = useMemo(() =>
    players.filter(p => search === '' || p.name.toLowerCase().includes(search.toLowerCase())).slice(0, 60),
  [search])

  if (step === 'done') {
    return (
      <div className="max-w-lg mx-auto px-4 py-12 flex flex-col items-center text-center gap-6">
        <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ background: '#EFF6F2' }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="#1C6E3A" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
        <div>
          <h2 className="text-[24px] tracking-tight" style={{ fontWeight: 800 }}>Pacco registrato</h2>
          <p className="text-[14px] mt-1" style={{ color: 'rgba(14,26,16,0.5)' }}>Etichetta generata e pronta per la stampa</p>
        </div>

        {/* Fake label */}
        <div className="w-full rounded-2xl p-5 border-2" style={{ background: '#FAFAF7', borderColor: '#0E1A10', borderStyle: 'dashed' }}>
          <div className="flex items-center justify-between mb-3">
            <img src="/logo.svg" alt="" className="w-8 h-8 rounded-lg" />
            <span className="text-[10px]" style={{ color: 'rgba(14,26,16,0.4)', fontWeight: 700, letterSpacing: '0.1em' }}>IBI LAUNDRY 2026</span>
          </div>
          <div className="text-[28px] tracking-tight mb-1" style={{ fontWeight: 800 }}>{code}</div>
          <div className="text-[14px] capitalize" style={{ fontWeight: 700 }}>{selected?.name}</div>
          <div className="text-[11px] mt-0.5 capitalize" style={{ color: 'rgba(14,26,16,0.45)' }}>
            {selected?.type}{selected?.nationality ? ` · ${selected.nationality}` : ''} · {location} · {session}
          </div>
          {/* Fake barcode */}
          <div className="mt-4 flex items-end gap-px justify-center h-10">
            {Array.from({ length: 48 }, (_, i) => (
              <div key={i} className="flex-1" style={{
                background: '#0E1A10',
                height: `${[100,60,80,40,90,55,75,45,100,70,50,85,65,95,40,75][i % 16]}%`,
              }} />
            ))}
          </div>
          <div className="text-[10px] text-center mt-1.5 font-mono" style={{ color: 'rgba(14,26,16,0.4)' }}>
            {code.replace('-', '')}0001
          </div>
        </div>

        <button onClick={() => { setStep('player'); setSelected(null); setSearch('') }}
          className="w-full py-4 rounded-2xl text-[15px]"
          style={{ background: '#0E1A10', color: '#FAFAF7', fontWeight: 700 }}>
          Registra un altro pacco
        </button>
      </div>
    )
  }

  if (step === 'confirm' && selected) {
    return (
      <div className="max-w-lg mx-auto px-4 py-5 space-y-5">
        <div>
          <div className="text-[10px] mb-1" style={{ color: '#D4960A', fontWeight: 700, letterSpacing: '0.12em' }}>STEP 2 DI 2</div>
          <h1 className="text-[22px] tracking-tight" style={{ fontWeight: 800 }}>Conferma</h1>
        </div>

        <div className="rounded-2xl p-4" style={{ background: '#0E1A10' }}>
          <div className="text-[11px] mb-1" style={{ color: 'rgba(250,250,247,0.4)', fontWeight: 600 }}>GIOCATORE</div>
          <div className="text-[18px] capitalize" style={{ color: '#FAFAF7', fontWeight: 800 }}>{selected.name}</div>
          <div className="text-[12px] mt-0.5 capitalize" style={{ color: 'rgba(250,250,247,0.45)' }}>
            {selected.type}{selected.nationality ? ` · ${selected.nationality}` : ''}
            {selected.ranking ? ` · #${selected.ranking} ATP` : ''}
          </div>
        </div>

        <div>
          <div className="text-[10px] mb-2" style={{ fontWeight: 700, letterSpacing: '0.1em', color: 'rgba(14,26,16,0.4)' }}>LOCATION</div>
          <div className="grid grid-cols-2 gap-2">
            {(['PM', 'CM'] as const).map(loc => (
              <button key={loc} onClick={() => setLocation(loc)}
                className="py-3 rounded-xl text-[14px]"
                style={{ background: location === loc ? '#0E1A10' : '#F3F2EE', color: location === loc ? '#D4960A' : 'rgba(14,26,16,0.6)', fontWeight: 800 }}>
                {loc}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="text-[10px] mb-2" style={{ fontWeight: 700, letterSpacing: '0.1em', color: 'rgba(14,26,16,0.4)' }}>SESSIONE</div>
          <div className="grid grid-cols-3 gap-2">
            {(['mattina', 'mezzogiorno', 'sera'] as const).map(s => (
              <button key={s} onClick={() => setSession(s)}
                className="py-3 rounded-xl text-[12px]"
                style={{ background: session === s ? '#0E1A10' : '#F3F2EE', color: session === s ? '#FAFAF7' : 'rgba(14,26,16,0.6)', fontWeight: session === s ? 700 : 500 }}>
                {s === 'mattina' ? '☀️' : s === 'mezzogiorno' ? '🌤' : '🌙'}<br />{s}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl px-4 py-3 flex items-center justify-between" style={{ background: '#F3F2EE' }}>
          <span className="text-[13px]" style={{ color: 'rgba(14,26,16,0.5)' }}>Codice assegnato</span>
          <span className="text-[15px] font-mono" style={{ fontWeight: 700 }}>{code}</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button onClick={() => setStep('player')}
            className="py-4 rounded-2xl text-[14px]"
            style={{ background: '#F3F2EE', color: 'rgba(14,26,16,0.6)', fontWeight: 600 }}>
            ← Indietro
          </button>
          <button onClick={() => setStep('done')}
            className="py-4 rounded-2xl text-[14px]"
            style={{ background: '#1C6E3A', color: '#FAFAF7', fontWeight: 700 }}>
            Registra
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-5 space-y-4">
      <div>
        <div className="text-[10px] mb-1" style={{ color: '#D4960A', fontWeight: 700, letterSpacing: '0.12em' }}>STEP 1 DI 2</div>
        <h1 className="text-[22px] tracking-tight" style={{ fontWeight: 800 }}>Seleziona giocatore</h1>
        <p className="text-[12px] mt-0.5" style={{ color: 'rgba(14,26,16,0.45)' }}>{players.length} accreditati</p>
      </div>

      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Cerca per nome…"
        className="w-full rounded-xl px-4 py-3 text-[14px] outline-none"
        style={{ background: '#F3F2EE', border: '1.5px solid transparent' }}
        onFocus={e => (e.target.style.borderColor = '#1C6E3A')}
        onBlur={e => (e.target.style.borderColor = 'transparent')}
        autoFocus
      />

      <div className="space-y-2">
        {filtered.map(p => (
          <button key={p.id}
            onClick={() => { setSelected(p); setStep('confirm') }}
            className="w-full flex items-center gap-3 rounded-2xl px-4 py-3.5 text-left transition-opacity active:opacity-70"
            style={{ background: '#F3F2EE' }}
          >
            <div className="w-9 h-9 rounded-xl flex-shrink-0 overflow-hidden" style={{ background: '#0E1A10' }}>
              {p.photo ? (
                <img src={p.photo} alt="" className="w-full h-full object-cover object-top" onError={e => { (e.target as HTMLImageElement).style.display = 'none' }} />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[10px]" style={{ color: '#D4960A', fontWeight: 800 }}>
                  {p.nationality?.slice(0, 3) || '—'}
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[14px] truncate capitalize" style={{ fontWeight: 700 }}>{p.name}</div>
              <div className="text-[11px] capitalize" style={{ color: 'rgba(14,26,16,0.45)' }}>
                {p.type}{p.ranking ? ` · #${p.ranking} ATP` : ''}
              </div>
            </div>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4 flex-shrink-0" style={{ color: 'rgba(14,26,16,0.25)' }}>
              <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-8 text-[14px]" style={{ color: 'rgba(14,26,16,0.4)' }}>Nessun risultato</div>
        )}
      </div>
    </div>
  )
}
