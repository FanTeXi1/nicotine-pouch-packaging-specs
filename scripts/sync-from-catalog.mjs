import { writeFileSync, mkdirSync } from 'node:fs'

const SOURCE_URL = process.env.CATALOG_URL || 'https://pouchdesk.com/catalog.json'
const FORBIDDEN_KEY_RE = /(?:price|subtotal|cents|cost|currency)/i

const res = await fetch(SOURCE_URL, { headers: { accept: 'application/json' } })
if (!res.ok) throw new Error(`Upstream fetch failed: HTTP ${res.status}`)
const payload = await res.json()
const items = Array.isArray(payload) ? payload : payload.items || payload.products
if (!Array.isArray(items) || items.length === 0) throw new Error('Catalog JSON returned no SKU rows')

const normalizeStatus = raw => {
  const s = String(raw || '').toLowerCase()
  return s.includes('production') || s.includes('out of stock') ? 'production_required' : 'availability_on_request'
}

// Upstream https://pouchdesk.com/catalog.json emits `verifyPackagingPhoto`, `edition`, `mgBasis`, and `urls` (en/es/de/sv/pl).
const rows = items.map(item => {
  for (const key of Object.keys(item)) {
    if (FORBIDDEN_KEY_RE.test(key)) throw new Error(`Compliance guard: forbidden pricing key "${key}" detected on ${item.sku}`)
  }
  const cansPerPack = Number.isInteger(item.cansPerPack) ? item.cansPerPack : null
  const cansPerCarton = Number.isInteger(item.cansPerCarton) ? item.cansPerCarton : null
  const estimatedCartonKg = cansPerCarton ? Number(((cansPerCarton * 30) / 1000).toFixed(1)) : null
  const edition = item.edition === 'US' || item.edition === 'EU' ? item.edition : null
  return {
    sku: String(item.sku),
    brand: String(item.brand),
    edition,
    name: String(item.name),
    line: String(item.line || ''),
    listedMg: typeof item.listedMg === 'number' ? item.listedMg : null,
    flavorFamily: String(item.flavorFamily),
    cansPerPack,
    cansPerCarton,
    estimatedCartonKg,
    supplyStatus: normalizeStatus(item.supplyStatus),
    verifyArt: Boolean(item.verifyPackagingPhoto ?? item.verifyArt),
    url: String(item.url)
  }
})

const headers = Object.keys(rows[0])
const csvEscape = v => {
  if (v === null || v === undefined) return ''
  const str = String(v)
  return /[",\n]/.test(str) ? `"${str.replaceAll('"', '""')}"` : str
}
const csv = [headers.join(','), ...rows.map(r => headers.map(h => csvEscape(r[h])).join(','))].join('\n') + '\n'

mkdirSync('data', { recursive: true })
writeFileSync('data/packaging-specs.json', JSON.stringify({
  source: SOURCE_URL,
  languages: Array.isArray(payload.languages) ? payload.languages : ['en', 'es', 'de', 'sv', 'pl'],
  syncedAt: new Date().toISOString(),
  count: rows.length,
  gramsPerCanEstimate: 30,
  items: rows
}, null, 2) + '\n')
writeFileSync('data/packaging-specs.csv', csv)
console.log(`Synced ${rows.length} SKUs from ${SOURCE_URL}`)
