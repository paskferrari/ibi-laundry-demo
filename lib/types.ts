export type PackageStatus =
  | 'registrato'
  | 'in_lavanderia'
  | 'pronto'
  | 'consegnato'
  | 'in_ritardo'
  | 'problema'

export type Location = 'PM' | 'CM'

export type SessionSlot = 'mattina' | 'mezzogiorno' | 'sera'

export interface Player {
  id: string
  name: string
  role: 'giocatore' | 'coach' | 'physio' | 'staff'
  country: string
}

export interface PackageEvent {
  at: string
  label: string
  by: string
}

export interface LaundryPackage {
  id: string
  code: string
  player: Player
  status: PackageStatus
  location: Location
  session: SessionSlot
  date: string
  events: PackageEvent[]
  notes?: string
}
