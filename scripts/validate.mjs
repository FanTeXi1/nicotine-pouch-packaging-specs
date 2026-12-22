import { readFileSync } from 'node:fs'

const rawText = readFileSync('data/packaging-specs.json', 'utf8')
const data = JSON.parse(rawText)
const items = data.items || []
const BRANDS = new Set(['ZYN', 'VELO', 'White Fox', 'PABLO', 'KILLA'])
const FAMILIES = new Set(['mint', 'fruit', 'citrus', 'ice', 'other'])

if (items.length < 100) throw new Error(`Expected >=100 SKUs, found ${items.length}`)
if (/"[^"]*(?:price|subtotal|cents|cost|currency)[^"]*"|\$\d+\.\d{2}/i.test(rawText)) {
  throw new Error('Compliance violation: unit pricing pattern detected in dataset')
}
if (/[\u4e00-\u9fff]/.test(rawText)) {
  throw new Error('Locale hygiene violation: unexpected CJK character detected in dataset')
}
if (!items.some(r => r.verifyArt)) {
  throw new Error('Mapping drift guard: expected >=1 verifyArt: true record (check upstream verifyPackagingPhoto mapping)')
}

const seen = new Set()
for (const row of items) {
  if (!/^[A-Z]{2}[0-9]{2,3}$/.test(row.sku)) throw new Error(`Invalid SKU format: ${row.sku}`)
  if (seen.has(row.sku)) throw new Error(`Duplicate SKU: ${row.sku}`)
  seen.add(row.sku)
  if (!BRANDS.has(row.brand)) throw new Error(`Unknown brand on ${row.sku}: ${row.brand}`)
  if (row.edition !== null && row.edition !== 'US' && row.edition !== 'EU') {
    throw new Error(`Invalid edition on ${row.sku}: ${row.edition}`)
  }
  if (!FAMILIES.has(row.flavorFamily)) throw new Error(`Unknown flavorFamily on ${row.sku}: ${row.flavorFamily}`)
  if (row.cansPerCarton !== null) {
    const expectedKg = Number(((row.cansPerCarton * 30) / 1000).toFixed(1))
    if (row.estimatedCartonKg !== expectedKg) {
      throw new Error(`Weight mismatch on ${row.sku}: got ${row.estimatedCartonKg}, expected ${expectedKg}`)
    }
  } else if (row.estimatedCartonKg !== null) {
    throw new Error(`Non-null estimatedCartonKg with null carton on ${row.sku}`)
  }
  if (!String(row.url).startsWith('https://pouchdesk.com/products/')) {
    throw new Error(`Invalid canonical URL on ${row.sku}: ${row.url}`)
  }
}

console.log(`Validation passed: ${items.length} unique SKUs, 0 pricing leaks, all carton weights consistent.`)
