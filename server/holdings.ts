interface Holding {
  rank: number
  name: string
  ticker?: string
  shares: number
  value: number
  weight: number
}

interface HoldingsResponse {
  investorId: string
  holdings: Holding[]
  asOf: string
  source: string
}

const UA = 'MasterInvestorsBot/1.0 (personal project)'

// Simple in-memory cache
const cache = new Map<string, { data: HoldingsResponse; expiry: number }>()

function getCached(key: string): HoldingsResponse | null {
  const entry = cache.get(key)
  if (entry && Date.now() < entry.expiry) return entry.data
  return null
}

function setCache(key: string, data: HoldingsResponse, ttlMs: number) {
  cache.set(key, { data, expiry: Date.now() + ttlMs })
}

// ── SEC EDGAR 13F ──

async function fetch13F(cik: string, investorId: string): Promise<HoldingsResponse> {
  const cached = getCached(`13f-${investorId}`)
  if (cached) return cached

  const paddedCik = cik.padStart(10, '0')

  // Step 1: Get latest 13F filing accession number
  const subRes = await fetch(
    `https://data.sec.gov/submissions/CIK${paddedCik}.json`,
    { headers: { 'User-Agent': UA } },
  )
  const subData = await subRes.json() as {
    filings: { recent: { form: string[]; accessionNumber: string[]; filingDate: string[] } }
  }

  const filings = subData.filings.recent
  let accession = ''
  let filingDate = ''
  for (let i = 0; i < filings.form.length; i++) {
    if (filings.form[i] === '13F-HR') {
      accession = filings.accessionNumber[i]
      filingDate = filings.filingDate[i]
      break
    }
  }

  if (!accession) throw new Error('No 13F filing found')

  // Step 2: Find infotable XML in the filing index
  const accNoDash = accession.replace(/-/g, '')
  const indexRes = await fetch(
    `https://www.sec.gov/Archives/edgar/data/${cik}/${accNoDash}/${accession}-index.htm`,
    { headers: { 'User-Agent': UA } },
  )
  const indexHtml = await indexRes.text()

  // Find the infotable XML file (not primary_doc, not xsl transform)
  const xmlMatches = indexHtml.match(/href="([^"]+\.xml)"/g) || []
  let infoTableUrl = ''
  for (const match of xmlMatches) {
    const url = match.replace('href="', '').replace('"', '')
    // Pick the raw infotable XML (not inside xsl folder, not primary_doc)
    if (!url.includes('primary_doc') && !url.includes('xsl') && !url.includes('XSL')) {
      infoTableUrl = url.startsWith('/') ? `https://www.sec.gov${url}` : url
      break
    }
  }

  if (!infoTableUrl) throw new Error('No infotable XML found')

  // Step 3: Parse the infotable XML
  const xmlRes = await fetch(infoTableUrl, { headers: { 'User-Agent': UA } })
  const xml = await xmlRes.text()

  // Parse XML entries - aggregate by issuer name
  // Handle both namespaced (ns1:infoTable) and plain (infoTable) tags
  const entries = new Map<string, { shares: number; value: number }>()
  const infoTableRegex = /<(?:\w+:)?infoTable>([\s\S]*?)<\/(?:\w+:)?infoTable>/g
  let match: RegExpExecArray | null
  while ((match = infoTableRegex.exec(xml)) !== null) {
    const block = match[1]
    const rawName = block.match(/<(?:\w+:)?nameOfIssuer>(.*?)<\/(?:\w+:)?nameOfIssuer>/)?.[1] || ''
    const name = rawName.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&apos;/g, "'").replace(/&quot;/g, '"')
    const value = parseInt(block.match(/<(?:\w+:)?value>(.*?)<\/(?:\w+:)?value>/)?.[1] || '0')
    const shares = parseInt(block.match(/<(?:\w+:)?sshPrnamt>(.*?)<\/(?:\w+:)?sshPrnamt>/)?.[1] || '0')

    const existing = entries.get(name)
    if (existing) {
      existing.shares += shares
      existing.value += value
    } else {
      entries.set(name, { shares, value })
    }
  }

  // Sort by value descending, take top 10
  const sorted = [...entries.entries()]
    .sort((a, b) => b[1].value - a[1].value)
    .slice(0, 10)

  const totalValue = [...entries.values()].reduce((sum, e) => sum + e.value, 0)

  const holdings: Holding[] = sorted.map(([name, data], i) => ({
    rank: i + 1,
    name,
    shares: data.shares,
    value: data.value,
    weight: totalValue > 0 ? Math.round((data.value / totalValue) * 10000) / 100 : 0,
  }))

  const result: HoldingsResponse = {
    investorId,
    holdings,
    asOf: filingDate,
    source: 'SEC 13F',
  }

  setCache(`13f-${investorId}`, result, 24 * 60 * 60 * 1000) // 24h cache
  return result
}

// ── ARK Holdings CSV ──

async function fetchArkHoldings(): Promise<HoldingsResponse> {
  const cached = getCached('ark-cathie')
  if (cached) return cached

  const res = await fetch(
    'https://assets.ark-funds.com/fund-documents/funds-etf-csv/ARK_INNOVATION_ETF_ARKK_HOLDINGS.csv',
    { headers: { 'User-Agent': UA } },
  )
  const csv = await res.text()
  const lines = csv.trim().split('\n').slice(1) // skip header

  const holdings: Holding[] = lines.slice(0, 10).map((line, i) => {
    const parts = line.split(',')
    // CSV format: date,fund,company,ticker,cusip,shares,market value ($),weight (%)
    const company = parts[2]
    const ticker = parts[3]
    const shares = parseInt(parts[5].replace(/"/g, '').replace(/,/g, ''))
    const value = parseFloat(parts[6].replace(/"/g, '').replace(/[$,]/g, ''))
    const weight = parseFloat(parts[7].replace(/%/g, ''))

    return {
      rank: i + 1,
      name: company,
      ticker,
      shares,
      value,
      weight,
    }
  })

  const asOf = lines[0]?.split(',')[0] || 'N/A'

  const result: HoldingsResponse = {
    investorId: 'cathie',
    holdings,
    asOf,
    source: 'ARK Daily',
  }

  setCache('ark-cathie', result, 4 * 60 * 60 * 1000) // 4h cache
  return result
}

// ── Weiss Classic Dividend Picks ──

function getWeissClassics(): HoldingsResponse {
  return {
    investorId: 'weiss',
    holdings: [
      { rank: 1, name: 'Johnson & Johnson', ticker: 'JNJ', shares: 0, value: 0, weight: 0 },
      { rank: 2, name: 'Procter & Gamble', ticker: 'PG', shares: 0, value: 0, weight: 0 },
      { rank: 3, name: 'Coca-Cola', ticker: 'KO', shares: 0, value: 0, weight: 0 },
      { rank: 4, name: 'PepsiCo', ticker: 'PEP', shares: 0, value: 0, weight: 0 },
      { rank: 5, name: 'Abbott Laboratories', ticker: 'ABT', shares: 0, value: 0, weight: 0 },
      { rank: 6, name: 'Emerson Electric', ticker: 'EMR', shares: 0, value: 0, weight: 0 },
      { rank: 7, name: '3M Company', ticker: 'MMM', shares: 0, value: 0, weight: 0 },
      { rank: 8, name: 'ExxonMobil', ticker: 'XOM', shares: 0, value: 0, weight: 0 },
      { rank: 9, name: 'McDonald\'s', ticker: 'MCD', shares: 0, value: 0, weight: 0 },
      { rank: 10, name: 'Colgate-Palmolive', ticker: 'CL', shares: 0, value: 0, weight: 0 },
    ],
    asOf: '经典推荐（韦斯生前研究）',
    source: 'Classic Picks',
  }
}

// ── Main Export ──

export async function fetchHoldings(investorId: string): Promise<HoldingsResponse> {
  switch (investorId) {
    case 'buffett':
      return fetch13F('1067983', 'buffett')
    case 'dalio':
      return fetch13F('1350694', 'dalio')
    case 'cathie':
      return fetchArkHoldings()
    case 'weiss':
      return getWeissClassics()
    default:
      throw new Error(`Unknown investor: ${investorId}`)
  }
}
