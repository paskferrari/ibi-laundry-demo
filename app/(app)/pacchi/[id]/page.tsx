import { packages } from '@/lib/real-data'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import PlayerPhoto from '@/components/PlayerPhoto'

export function generateStaticParams() {
  return packages.map(p => ({ id: p.id }))
}

type Status = typeof packages[0]['status']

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

function Badge({ status }: { status: Status }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px]"
      style={{ background: `${statusColor[status]}18`, color: statusColor[status], fontWeight: 700 }}>
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: statusColor[status] }} />
      {statusLabel[status]}
    </span>
  )
}

export default async function PackageDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const pkg = packages.find(p => p.id === id)
  if (!pkg) notFound()

  const status = pkg.status as Status

  return (
    <div className="max-w-lg mx-auto px-4 py-5 space-y-5">
      <Link href="/pacchi" className="flex items-center gap-1.5 text-[13px]" style={{ color: '#1C6E3A', fontWeight: 600 }}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
          <path d="M15 18l-6-6 6-6"/>
        </svg>
        Pacchi
      </Link>

      {/* Header */}
      <div className="rounded-2xl p-5" style={{ background: '#0E1A10' }}>
        <div className="flex items-start gap-4">
          {/* Photo */}
          <div className="w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0" style={{ background: 'rgba(255,255,255,0.08)' }}>
            <PlayerPhoto photo={pkg.player?.photo} fallback={pkg.location} className="w-full h-full" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[11px] mb-1" style={{ color: 'rgba(250,250,247,0.4)', fontWeight: 600, letterSpacing: '0.1em' }}>
              {pkg.code}
            </div>
            <div className="text-[20px] leading-snug capitalize" style={{ color: '#FAFAF7', fontWeight: 800 }}>
              {pkg.player?.name || 'N/D'}
            </div>
            {pkg.player && (
              <div className="text-[12px] mt-0.5 capitalize" style={{ color: 'rgba(250,250,247,0.45)' }}>
                {pkg.player.type}{pkg.player.nationality ? ` · ${pkg.player.nationality}` : ''}
                {pkg.player.ranking ? ` · #${pkg.player.ranking} ATP` : ''}
              </div>
            )}
          </div>
          <div className="text-[20px] flex-shrink-0" style={{ color: '#D4960A', fontWeight: 800 }}>{pkg.location}</div>
        </div>
        <div className="mt-4">
          <Badge status={status} />
        </div>
      </div>

      {/* Operatori */}
      <div className="rounded-2xl px-4" style={{ background: '#F3F2EE' }}>
        {[
          { k: 'Registrato da',   v: pkg.registeredBy || '—' },
          { k: 'Consegnato da',   v: pkg.deliveredBy || '—' },
          { k: 'Contenuto',       v: pkg.contentType || '—' },
          { k: 'Data',            v: pkg.date || '—' },
          { k: 'Locker',          v: pkg.player?.locker ? `#${pkg.player.locker}` : '—' },
        ].map(({ k, v }) => (
          <div key={k} className="flex justify-between items-center py-3 border-b last:border-0" style={{ borderColor: '#E8E7E3' }}>
            <span className="text-[12px]" style={{ color: 'rgba(14,26,16,0.5)' }}>{k}</span>
            <span className="text-[13px] capitalize" style={{ fontWeight: 600 }}>{v}</span>
          </div>
        ))}
      </div>

      {/* Timeline */}
      {pkg.events.length > 0 && (
        <div>
          <div className="text-[10px] mb-3" style={{ fontWeight: 700, letterSpacing: '0.12em', color: 'rgba(14,26,16,0.4)' }}>
            TIMELINE
          </div>
          <div>
            {pkg.events.map((ev, i) => {
              const isLast = i === pkg.events.length - 1
              const evStatus = (ev.status || '') as Status
              const dot = isLast ? (statusColor[evStatus] || '#D4960A') : '#D4960A'
              return (
                <div key={i} className="flex gap-3">
                  <div className="flex flex-col items-center w-5 flex-shrink-0">
                    <div className="w-2 h-2 rounded-full mt-1 flex-shrink-0" style={{ background: dot }} />
                    {!isLast && <div className="w-0.5 flex-1 my-1" style={{ background: '#E8E7E3' }} />}
                  </div>
                  <div className="pb-4 flex-1">
                    <div className="text-[13px]" style={{ fontWeight: 600 }}>{ev.label}</div>
                    <div className="text-[11px] mt-0.5" style={{ color: 'rgba(14,26,16,0.45)' }}>
                      {ev.date} {ev.at} · {ev.by}
                    </div>
                    {ev.note && ev.note !== ev.label && (
                      <div className="text-[11px] mt-0.5 italic" style={{ color: 'rgba(14,26,16,0.4)' }}>{ev.note}</div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Notes */}
      {pkg.notes && (
        <div className="rounded-2xl px-4 py-3" style={{ background: '#FDF6E3', border: '1.5px solid rgba(212,150,10,0.2)' }}>
          <div className="text-[10px] mb-1" style={{ fontWeight: 700, color: '#D4960A', letterSpacing: '0.1em' }}>NOTE</div>
          <div className="text-[13px]">{pkg.notes}</div>
        </div>
      )}
    </div>
  )
}
