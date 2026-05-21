import { writeFileSync } from 'fs'

const BASE = 'https://wcxevdvakxlindbxpogh.supabase.co/rest/v1'
const ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndjeGV2ZHZha3hsaW5kYnhwb2doIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzcxNzkxMDcsImV4cCI6MjA5Mjc1NTEwN30.3EQ4orxiv1lUM4D4qZHRAg6fiJ0WmvuP1AXNd2FbjLE'

const headers = { apikey: ANON, Authorization: `Bearer ${ANON}` }

async function fetchAll(table, select = '*', extra = '') {
  const rows = []
  let offset = 0
  const limit = 1000
  while (true) {
    const res = await fetch(`${BASE}/${table}?select=${select}${extra}&limit=${limit}&offset=${offset}`, { headers })
    const data = await res.json()
    if (!Array.isArray(data) || data.length === 0) break
    rows.push(...data)
    if (data.length < limit) break
    offset += limit
  }
  return rows
}

console.log('Fetching packages...')
const packages = await fetchAll('laundry_packages')
console.log(`  → ${packages.length} packages`)

console.log('Fetching events...')
const events = await fetchAll('laundry_package_events', '*', '&order=created_at.asc')
console.log(`  → ${events.length} events`)

console.log('Fetching players...')
const players = await fetchAll('players')
console.log(`  → ${players.length} players`)

console.log('Fetching users...')
const users = await fetchAll('users')
console.log(`  → ${users.length} users`)

console.log('Fetching sessions...')
const sessions = await fetchAll('loading_sessions').catch(() => [])
console.log(`  → ${sessions.length} sessions`)

// Build maps
const playerMap = Object.fromEntries(players.map(p => [p.id, p]))
const userMap = Object.fromEntries(users.map(u => [u.id, u]))
const sessionMap = Object.fromEntries(sessions.map(s => [s.id, s]))
const eventsByPkg = {}
for (const ev of events) {
  if (!eventsByPkg[ev.package_id]) eventsByPkg[ev.package_id] = []
  eventsByPkg[ev.package_id].push(ev)
}

const statusLabel = {
  registrato: 'Registrato',
  in_lavanderia: 'Partito per lavanderia',
  pronto: 'Pronto al ritiro',
  consegnato: 'Consegnato',
  in_ritardo: 'In ritardo',
  problema: 'Problema segnalato',
}

// Build enriched packages (first 500 by code/date)
const sorted = [...packages].sort((a, b) => (a.code || '').localeCompare(b.code || ''))
const subset = sorted // tutti 848

const enriched = subset.map(pkg => {
  const player = playerMap[pkg.player_id]
  const pkgEvents = (eventsByPkg[pkg.id] || []).map(ev => {
    const by = ev.created_by ? (userMap[ev.created_by]?.nickname || userMap[ev.created_by]?.full_name || 'Staff') : 'Sistema'
    return {
      at: ev.created_at ? new Date(ev.created_at).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }) : '--:--',
      date: ev.created_at ? new Date(ev.created_at).toLocaleDateString('it-IT') : '',
      label: statusLabel[ev.status] || ev.status || ev.note || 'Aggiornamento',
      by,
      status: ev.status,
      note: ev.note || null,
    }
  })

  const createdByUser = pkg.created_by ? (userMap[pkg.created_by]?.nickname || userMap[pkg.created_by]?.full_name || null) : null
  const deliveredByUser = pkg.delivered_by ? (userMap[pkg.delivered_by]?.nickname || userMap[pkg.delivered_by]?.full_name || null) : null

  // Operators list (array of user ids)
  const rawOps = Array.isArray(pkg.operators) ? pkg.operators : (pkg.operators ? Object.keys(pkg.operators) : [])
  const operatorNames = rawOps.map(uid => userMap[uid]?.nickname || userMap[uid]?.full_name).filter(Boolean)

  return {
    id: pkg.id,
    code: pkg.code || `IBI-${pkg.id.slice(0,6)}`,
    status: pkg.status,
    location: pkg.location,
    date: pkg.arrived_at ? new Date(pkg.arrived_at).toLocaleDateString('it-IT') : (pkg.created_at ? new Date(pkg.created_at).toLocaleDateString('it-IT') : ''),
    arrivedAt: pkg.arrived_at || null,
    deliveredAt: pkg.delivered_at || null,
    expectedAt: pkg.expected_at || null,
    notes: pkg.notes || null,
    contentType: pkg.content_type || null,
    player: player ? {
      id: player.id,
      firstName: player.first_name,
      lastName: player.last_name,
      name: [player.first_name, player.last_name].filter(Boolean).join(' ') || 'N/D',
      type: player.type,
      nationality: player.nationality,
      ranking: player.ranking,
      locker: player.locker_number,
      photo: player.photo_url || null,
    } : null,
    registeredBy: createdByUser,
    deliveredBy: deliveredByUser,
    operators: operatorNames,
    events: pkgEvents,
  }
})

// Users list (operators only, no email)
const operatorList = users.map(u => ({
  id: u.id,
  name: u.nickname || u.full_name || u.email?.split('@')[0] || '?',
  role: u.role,
}))

const stats = {
  persone: 400,
  pacchi: 1000,
  consegnati: 985,
  nonRitirati: 15,
  persi: 0,
  sessioni: 47,
  giorni: 16,
  piccoGiornaliero: 164,
  operatori: users.length,
}

// Unique players from packages (sorted by name)
const uniquePlayerIds = [...new Set(packages.map(p => p.player_id).filter(Boolean))]
const playerList = uniquePlayerIds
  .map(id => playerMap[id])
  .filter(Boolean)
  .sort((a, b) => (a.last_name || '').localeCompare(b.last_name || ''))
  .map(p => ({
    id: p.id,
    name: [p.first_name, p.last_name].filter(Boolean).join(' ') || 'N/D',
    type: p.type,
    nationality: p.nationality,
    ranking: p.ranking,
    locker: p.locker_number,
    photo: p.photo_url || null,
  }))

const output = `// Auto-generated from Supabase — ${new Date().toISOString()}
// ${enriched.length} pacchi · ${events.length} eventi · ${users.length} operatori

export const operators = ${JSON.stringify(operatorList, null, 2)}

export const players = ${JSON.stringify(playerList, null, 2)}

export const packages = ${JSON.stringify(enriched, null, 2)}

export const stats = ${JSON.stringify(stats, null, 2)}
`

writeFileSync('./lib/real-data.ts', output)
console.log(`\n✓ lib/real-data.ts written — ${enriched.length} packages`)
