import type { LaundryPackage, Player } from './types'

export const players: Player[] = [
  { id: 'p1', name: 'Jannik Sinner', role: 'giocatore', country: 'ITA' },
  { id: 'p2', name: 'Carlos Alcaraz', role: 'giocatore', country: 'ESP' },
  { id: 'p3', name: 'Novak Djokovic', role: 'giocatore', country: 'SRB' },
  { id: 'p4', name: 'Daniil Medvedev', role: 'giocatore', country: 'RUS' },
  { id: 'p5', name: 'Holger Rune', role: 'giocatore', country: 'DEN' },
  { id: 'p6', name: 'Stefanos Tsitsipas', role: 'giocatore', country: 'GRE' },
  { id: 'p7', name: 'Taylor Fritz', role: 'giocatore', country: 'USA' },
  { id: 'p8', name: 'Alexander Zverev', role: 'giocatore', country: 'GER' },
  { id: 'p9', name: 'Lorenzo Musetti', role: 'giocatore', country: 'ITA' },
  { id: 'p10', name: 'Tommy Paul', role: 'giocatore', country: 'USA' },
  { id: 'p11', name: 'Ben Shelton', role: 'giocatore', country: 'USA' },
  { id: 'p12', name: 'Arthur Fils', role: 'giocatore', country: 'FRA' },
  { id: 'p13', name: 'Casper Ruud', role: 'giocatore', country: 'NOR' },
  { id: 'p14', name: 'Grigor Dimitrov', role: 'giocatore', country: 'BUL' },
  { id: 'p15', name: 'Matteo Berrettini', role: 'giocatore', country: 'ITA' },
  { id: 'c1', name: 'Simone Vagnozzi', role: 'coach', country: 'ITA' },
  { id: 'c2', name: 'Ivan Lendl', role: 'coach', country: 'USA' },
  { id: 'ph1', name: 'Marco Panichi', role: 'physio', country: 'ITA' },
  { id: 'ph2', name: 'Luis Badosa', role: 'physio', country: 'ESP' },
  { id: 's1', name: 'ATP Staff Accreditation', role: 'staff', country: '' },
]

export const packages: LaundryPackage[] = [
  {
    id: 'pkg-001', code: 'IBI-0001', player: players[0], status: 'consegnato',
    location: 'CM', session: 'mattina', date: '2026-05-02',
    events: [
      { at: '08:14', label: 'Registrato', by: 'Staff A' },
      { at: '09:00', label: 'Partito per lavanderia', by: 'Staff B' },
      { at: '14:30', label: 'Pronto al ritiro', by: 'Sistema' },
      { at: '16:45', label: 'Consegnato', by: 'Staff C' },
    ],
  },
  {
    id: 'pkg-002', code: 'IBI-0002', player: players[1], status: 'consegnato',
    location: 'CM', session: 'mattina', date: '2026-05-02',
    events: [
      { at: '08:22', label: 'Registrato', by: 'Staff A' },
      { at: '09:00', label: 'Partito per lavanderia', by: 'Staff B' },
      { at: '15:10', label: 'Pronto al ritiro', by: 'Sistema' },
      { at: '17:30', label: 'Consegnato', by: 'Staff A' },
    ],
  },
  {
    id: 'pkg-003', code: 'IBI-0003', player: players[2], status: 'consegnato',
    location: 'PM', session: 'mattina', date: '2026-05-03',
    events: [
      { at: '09:05', label: 'Registrato', by: 'Staff D' },
      { at: '10:00', label: 'Partito per lavanderia', by: 'Staff E' },
      { at: '16:00', label: 'Pronto al ritiro', by: 'Sistema' },
      { at: '18:20', label: 'Consegnato', by: 'Staff D' },
    ],
  },
  {
    id: 'pkg-004', code: 'IBI-0004', player: players[3], status: 'in_lavanderia',
    location: 'CM', session: 'mattina', date: '2026-05-20',
    events: [
      { at: '08:45', label: 'Registrato', by: 'Staff B' },
      { at: '09:30', label: 'Partito per lavanderia', by: 'Staff A' },
    ],
  },
  {
    id: 'pkg-005', code: 'IBI-0005', player: players[4], status: 'pronto',
    location: 'PM', session: 'mezzogiorno', date: '2026-05-20',
    events: [
      { at: '12:10', label: 'Registrato', by: 'Staff C' },
      { at: '13:00', label: 'Partito per lavanderia', by: 'Staff B' },
      { at: '16:50', label: 'Pronto al ritiro', by: 'Sistema' },
    ],
  },
  {
    id: 'pkg-006', code: 'IBI-0006', player: players[5], status: 'pronto',
    location: 'CM', session: 'mattina', date: '2026-05-20',
    events: [
      { at: '08:30', label: 'Registrato', by: 'Staff A' },
      { at: '09:15', label: 'Partito per lavanderia', by: 'Staff D' },
      { at: '15:40', label: 'Pronto al ritiro', by: 'Sistema' },
    ],
  },
  {
    id: 'pkg-007', code: 'IBI-0007', player: players[6], status: 'consegnato',
    location: 'PM', session: 'sera', date: '2026-05-04',
    events: [
      { at: '18:20', label: 'Registrato', by: 'Staff E' },
      { at: '19:00', label: 'Partito per lavanderia', by: 'Staff B' },
      { at: '08:30', label: 'Pronto al ritiro', by: 'Sistema' },
      { at: '09:45', label: 'Consegnato', by: 'Staff A' },
    ],
  },
  {
    id: 'pkg-008', code: 'IBI-0008', player: players[7], status: 'in_lavanderia',
    location: 'CM', session: 'mattina', date: '2026-05-20',
    events: [
      { at: '09:00', label: 'Registrato', by: 'Staff C' },
      { at: '09:45', label: 'Partito per lavanderia', by: 'Staff A' },
    ],
  },
  {
    id: 'pkg-009', code: 'IBI-0009', player: players[8], status: 'pronto',
    location: 'PM', session: 'mattina', date: '2026-05-20',
    events: [
      { at: '08:55', label: 'Registrato', by: 'Staff D' },
      { at: '09:30', label: 'Partito per lavanderia', by: 'Staff E' },
      { at: '14:00', label: 'Pronto al ritiro', by: 'Sistema' },
    ],
  },
  {
    id: 'pkg-010', code: 'IBI-0010', player: players[9], status: 'registrato',
    location: 'CM', session: 'mattina', date: '2026-05-20',
    events: [
      { at: '10:15', label: 'Registrato', by: 'Staff B' },
    ],
  },
  {
    id: 'pkg-011', code: 'IBI-0011', player: players[10], status: 'in_ritardo',
    location: 'PM', session: 'mattina', date: '2026-05-19',
    events: [
      { at: '08:30', label: 'Registrato', by: 'Staff A' },
      { at: '09:15', label: 'Partito per lavanderia', by: 'Staff C' },
      { at: '18:00', label: 'Atteso ma non ricevuto — in ritardo', by: 'Sistema' },
    ],
    notes: 'Contattata lavanderia alle 18:30',
  },
  {
    id: 'pkg-012', code: 'IBI-0012', player: players[11], status: 'consegnato',
    location: 'CM', session: 'mezzogiorno', date: '2026-05-05',
    events: [
      { at: '12:30', label: 'Registrato', by: 'Staff E' },
      { at: '13:30', label: 'Partito per lavanderia', by: 'Staff A' },
      { at: '17:00', label: 'Pronto al ritiro', by: 'Sistema' },
      { at: '18:10', label: 'Consegnato', by: 'Staff B' },
    ],
  },
  {
    id: 'pkg-013', code: 'IBI-0013', player: players[12], status: 'consegnato',
    location: 'PM', session: 'sera', date: '2026-05-06',
    events: [
      { at: '19:00', label: 'Registrato', by: 'Staff D' },
      { at: '19:45', label: 'Partito per lavanderia', by: 'Staff C' },
      { at: '09:20', label: 'Pronto al ritiro', by: 'Sistema' },
      { at: '10:30', label: 'Consegnato', by: 'Staff A' },
    ],
  },
  {
    id: 'pkg-014', code: 'IBI-0014', player: players[13], status: 'problema',
    location: 'CM', session: 'mattina', date: '2026-05-07',
    events: [
      { at: '08:40', label: 'Registrato', by: 'Staff B' },
      { at: '09:30', label: 'Partito per lavanderia', by: 'Staff E' },
      { at: '17:30', label: 'Segnalato problema — etichetta illeggibile', by: 'Lavanderia' },
    ],
    notes: 'Etichetta staccata durante il processo. Da verificare con lavanderia.',
  },
  {
    id: 'pkg-015', code: 'IBI-0015', player: players[14], status: 'consegnato',
    location: 'PM', session: 'mattina', date: '2026-05-07',
    events: [
      { at: '09:10', label: 'Registrato', by: 'Staff C' },
      { at: '10:00', label: 'Partito per lavanderia', by: 'Staff A' },
      { at: '15:30', label: 'Pronto al ritiro', by: 'Sistema' },
      { at: '17:00', label: 'Consegnato', by: 'Staff D' },
    ],
  },
  {
    id: 'pkg-016', code: 'IBI-0016', player: players[15], status: 'consegnato',
    location: 'CM', session: 'mattina', date: '2026-05-08',
    events: [
      { at: '08:20', label: 'Registrato', by: 'Staff A' },
      { at: '09:00', label: 'Partito per lavanderia', by: 'Staff B' },
      { at: '14:45', label: 'Pronto al ritiro', by: 'Sistema' },
      { at: '16:00', label: 'Consegnato', by: 'Staff C' },
    ],
  },
  {
    id: 'pkg-017', code: 'IBI-0017', player: players[16], status: 'registrato',
    location: 'PM', session: 'mattina', date: '2026-05-20',
    events: [
      { at: '10:40', label: 'Registrato', by: 'Staff D' },
    ],
  },
  {
    id: 'pkg-018', code: 'IBI-0018', player: players[17], status: 'consegnato',
    location: 'CM', session: 'sera', date: '2026-05-09',
    events: [
      { at: '18:45', label: 'Registrato', by: 'Staff E' },
      { at: '19:30', label: 'Partito per lavanderia', by: 'Staff A' },
      { at: '08:50', label: 'Pronto al ritiro', by: 'Sistema' },
      { at: '10:15', label: 'Consegnato', by: 'Staff B' },
    ],
  },
  {
    id: 'pkg-019', code: 'IBI-0019', player: players[18], status: 'in_lavanderia',
    location: 'PM', session: 'mezzogiorno', date: '2026-05-20',
    events: [
      { at: '12:00', label: 'Registrato', by: 'Staff C' },
      { at: '13:00', label: 'Partito per lavanderia', by: 'Staff D' },
    ],
  },
  {
    id: 'pkg-020', code: 'IBI-0020', player: players[19], status: 'in_ritardo',
    location: 'CM', session: 'mattina', date: '2026-05-19',
    events: [
      { at: '09:00', label: 'Registrato', by: 'Staff A' },
      { at: '09:45', label: 'Partito per lavanderia', by: 'Staff E' },
      { at: '19:00', label: 'Non rientrato — contatto lavanderia in corso', by: 'Sistema' },
    ],
    notes: 'Secondo pacco smarrito temporaneamente. Recuperato il giorno dopo.',
  },
]

export const stats = {
  persone: 400,
  pacchi: 1000,
  consegnati: 985,
  nonRitirati: 15,
  persi: 0,
  sessioni: 47,
  giorni: 16,
  piccoGiornaliero: 164,
  operatori: 10,
}
