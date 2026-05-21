'use client'
import { useState, useMemo } from 'react'
import Link from 'next/link'
import { packages } from '@/lib/real-data'

type Status = typeof packages[0]['status']

const ALL = 'tutti'
const filters: { key: string; label: string }[] = [
  { key: ALL, label: 'Tutti' },
  { key: 'registrato', label: 'Registrati' },
  { key: 'in_lavanderia', label: 'In lav.' },
  { key: 'pronto', label: 'Pronti' },
  { key: 'consegnato', label: 'Consegnati' },
  { key: 'in_ritardo', label: 'In ritardo' },
  { key: 'problema', label: 'Problema' },
]

const statusColor: Record<Status, string> = {
  registrato:    '#2855C8',
  in_lavanderia: '#1C6E3A',
  pronto:        '#0A7A3E',
  consegnato:    '#5dd48a',
  in_ritardo:    '#C2550A',
  problema:      '#B91C1C',
}

const statusLabel: Record<Status, string> = {
  registrato:    'Registrato',
  in_lavanderia: 'In lavanderia',
  pronto:        'Pronto',
  consegnato:    'Consegnato',
  in_ritardo:    'In ritardo',
  problema:      'Problema',
}

function StatusDot({ status }: { status: Status }) {
  return (
    <span className="flex items-center gap-1.5 text-[11px]" style={{ color: statusColor[status], fontWeight: 600 }}>
      <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: statusColor[status] }} />
      {statusLabel[status]}
    </span>
  )
}

export default function PacchiPage() {
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState(ALL)

  const visible = useMemo(() => packages.filter(p => {
    const matchFilter = filter === ALL || p.status === filter
    const name = p.player?.name?.toLowerCase() ?? ''
    const matchQ = q === '' || name.includes(q.toLowerCase()) || p.code.toLowerCase().includes(q.toLowerCase())
    return matchFilter && matchQ
  }), [q, filter])

  return (
    <div className="max-w-lg mx-auto">
      <div className="px-4 pt-5 pb-3">
        <input
          value={q}
          onChange={e => setQ(e.target.value)}
          placeholder="Cerca giocatore o codice…"
          className="w-full rounded-xl px-4 py-3 text-[14px] outline-none"
          style={{ background: '#F3F2EE', border: '1.5px solid transparent' }}
          onFocus={e => (e.target.style.borderColor = '#1C6E3A')}
          onBlur={e => (e.target.style.borderColor = 'transparent')}
        />
      </div>

      <div className="px-4 pb-4 flex gap-2 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
        {filters.map(f => (
          <button key={f.key} onClick={() => setFilter(f.key)}
            className="flex-shrink-0 px-3 py-1.5 rounded-full text-[12px] transition-colors"
            style={{
              background: filter === f.key ? '#0E1A10' : '#F3F2EE',
              color: filter === f.key ? '#FAFAF7' : 'rgba(14,26,16,0.6)',
              fontWeight: filter === f.key ? 700 : 500,
            }}>
            {f.label}
          </button>
        ))}
      </div>

      <div className="px-4 pb-2 text-[11px]" style={{ color: 'rgba(14,26,16,0.4)', fontWeight: 600, letterSpacing: '0.08em' }}>
        {visible.length} PACCHI
      </div>

      <div className="px-4 space-y-2 pb-4">
        {visible.length === 0 && (
          <div className="text-center py-12 text-[14px]" style={{ color: 'rgba(14,26,16,0.4)' }}>Nessun pacco trovato</div>
        )}
        {visible.map(pkg => (
          <Link key={pkg.id} href={`/pacchi/${pkg.id}`}
            className="flex items-center gap-3 rounded-2xl px-4 py-3.5 transition-opacity active:opacity-70 block"
            style={{ background: '#F3F2EE' }}
          >
            {/* Avatar */}
            <div className="w-10 h-10 rounded-xl flex-shrink-0 overflow-hidden relative" style={{ background: '#0E1A10' }}>
              {pkg.player?.photo ? (
                <img src={pkg.player.photo} alt="" className="w-full h-full object-cover object-top" onError={e => { (e.target as HTMLImageElement).style.display = 'none' }} />
              ) : (
                <span className="absolute inset-0 flex items-center justify-center text-[11px]" style={{ color: '#D4960A', fontWeight: 800 }}>
                  {pkg.location || '?'}
                </span>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="text-[14px] truncate capitalize" style={{ fontWeight: 700 }}>
                {pkg.player?.name || 'N/D'}
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[11px]" style={{ color: 'rgba(14,26,16,0.45)' }}>{pkg.code}</span>
                {pkg.registeredBy && (
                  <span className="text-[11px]" style={{ color: 'rgba(14,26,16,0.3)' }}>· da {pkg.registeredBy}</span>
                )}
              </div>
            </div>

            <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
              <StatusDot status={pkg.status as Status} />
              <div className="text-[10px]" style={{ color: 'rgba(14,26,16,0.3)' }}>{pkg.date}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
