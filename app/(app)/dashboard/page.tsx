import { stats, packages } from '@/lib/real-data'

type Status = typeof packages[0]['status']
const statusCount = (s: Status) => packages.filter(p => p.status === s).length

function StatCard({ value, label, sub, accent }: { value: string | number; label: string; sub?: string; accent?: boolean }) {
  return (
    <div className="rounded-2xl p-4" style={{ background: accent ? '#0E1A10' : '#F3F2EE' }}>
      <div className="text-[32px] leading-none tracking-tight" style={{ color: accent ? '#5dd48a' : '#1C6E3A', fontWeight: 800 }}>
        {value}
      </div>
      <div className="mt-1 text-[12px]" style={{ color: accent ? 'rgba(250,250,247,0.9)' : '#0E1A10', fontWeight: 600 }}>
        {label}
      </div>
      {sub && <div className="text-[11px] mt-0.5" style={{ color: accent ? 'rgba(250,250,247,0.4)' : 'rgba(14,26,16,0.4)' }}>{sub}</div>}
    </div>
  )
}

function StatusRow({ label, count, color }: { label: string; count: number; color: string }) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b last:border-0" style={{ borderColor: '#E8E7E3' }}>
      <div className="flex items-center gap-2.5">
        <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: color }} />
        <span className="text-[13px]">{label}</span>
      </div>
      <span className="text-[13px] tabular-nums" style={{ fontWeight: 700 }}>{count}</span>
    </div>
  )
}

export default function DashboardPage() {
  const pctConsegnati = ((stats.consegnati / stats.pacchi) * 100).toFixed(1)

  return (
    <div className="px-4 py-5 space-y-5 max-w-lg mx-auto">
      <div>
        <div className="text-[10px] mb-1" style={{ color: '#D4960A', fontWeight: 700, letterSpacing: '0.15em' }}>
          IBI 2026 · 2–17 MAGGIO · 16 GIORNI
        </div>
        <h1 className="text-[26px] leading-tight tracking-tight" style={{ fontWeight: 800 }}>
          Riepilogo<br />operativo
        </h1>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <StatCard value={stats.pacchi.toLocaleString('it')} label="Pacchi processati" sub={`picco: ${stats.piccoGiornaliero} in un giorno`} accent />
        <StatCard value={stats.persone} label="Persone servite" sub="giocatori, coach, staff" />
        <StatCard value={`${pctConsegnati}%`} label="Tasso consegna" sub={`${stats.consegnati} su ${stats.pacchi}`} />
        <StatCard value={stats.sessioni} label="Sessioni carico" sub={`${stats.operatori} operatori`} />
      </div>

      <div className="rounded-2xl px-4 py-3 flex items-center gap-3" style={{ background: '#EFF6F2', border: '1.5px solid rgba(28,110,58,0.15)' }}>
        <span className="text-2xl">🎾</span>
        <div>
          <div className="text-[13px]" style={{ fontWeight: 700, color: '#1C6E3A' }}>0 pacchi persi in 16 giorni</div>
          <div className="text-[11px]" style={{ color: 'rgba(14,26,16,0.5)' }}>15 non ritirati → riconsegnati al desk</div>
        </div>
      </div>

      <div>
        <div className="text-[10px] mb-3" style={{ fontWeight: 700, letterSpacing: '0.12em', color: 'rgba(14,26,16,0.4)' }}>
          STATO DATASET ({packages.length} pacchi)
        </div>
        <div className="rounded-2xl px-4" style={{ background: '#F3F2EE' }}>
          <StatusRow label="Registrati"    count={statusCount('registrato')}    color="#2855C8" />
          <StatusRow label="In lavanderia" count={statusCount('in_lavanderia')} color="#1C6E3A" />
          <StatusRow label="Pronti"        count={statusCount('pronto')}        color="#0A7A3E" />
          <StatusRow label="Consegnati"    count={statusCount('consegnato')}    color="#5dd48a" />
          <StatusRow label="In ritardo"    count={statusCount('in_ritardo')}    color="#C2550A" />
          <StatusRow label="Problema"      count={statusCount('problema')}      color="#B91C1C" />
        </div>
      </div>

      <div>
        <div className="text-[10px] mb-3" style={{ fontWeight: 700, letterSpacing: '0.12em', color: 'rgba(14,26,16,0.4)' }}>
          LOCATION
        </div>
        <div className="grid grid-cols-2 gap-3">
          {(['PM', 'CM'] as const).map(loc => (
            <div key={loc} className="rounded-2xl p-4" style={{ background: '#F3F2EE' }}>
              <div className="text-[22px]" style={{ fontWeight: 800, color: '#D4960A' }}>{loc}</div>
              <div className="text-[12px]" style={{ color: 'rgba(14,26,16,0.6)' }}>
                {loc === 'PM' ? 'Piscine Maschili' : 'Centrale Maschile'}
              </div>
              <div className="text-[20px] mt-2" style={{ fontWeight: 700 }}>
                {packages.filter(p => p.location === loc).length}
                <span className="text-[12px] ml-1" style={{ color: 'rgba(14,26,16,0.4)', fontWeight: 400 }}>pacchi</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
