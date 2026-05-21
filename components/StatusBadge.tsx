import type { PackageStatus } from '@/lib/types'

const config: Record<PackageStatus, { label: string; bg: string; color: string }> = {
  registrato:    { label: 'Registrato',    bg: '#E8F0FF', color: '#2855C8' },
  in_lavanderia: { label: 'In lavanderia', bg: '#EFF6F2', color: '#1C6E3A' },
  pronto:        { label: 'Pronto',        bg: '#EAFAF1', color: '#0A7A3E' },
  consegnato:    { label: 'Consegnato',    bg: '#F0FDF4', color: '#16803C' },
  in_ritardo:    { label: 'In ritardo',    bg: '#FFF7ED', color: '#C2550A' },
  problema:      { label: 'Problema',      bg: '#FEF2F2', color: '#B91C1C' },
}

export default function StatusBadge({ status }: { status: PackageStatus }) {
  const c = config[status]
  return (
    <span
      style={{ background: c.bg, color: c.color }}
      className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-700 tracking-wide whitespace-nowrap font-semibold"
    >
      {c.label}
    </span>
  )
}
