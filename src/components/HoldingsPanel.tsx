import { useEffect, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'

interface Holding {
  rank: number
  name: string
  ticker?: string
  shares: number
  value: number
  weight: number
}

interface HoldingsData {
  investorId: string
  holdings: Holding[]
  asOf: string
  source: string
}

function formatValue(value: number): string {
  if (value === 0) return '-'
  if (value >= 1e9) return `$${(value / 1e9).toFixed(1)}B`
  if (value >= 1e6) return `$${(value / 1e6).toFixed(0)}M`
  return `$${value.toLocaleString()}`
}

export default function HoldingsPanel({ investorId }: { investorId: string }) {
  const { t } = useLanguage()
  const [data, setData] = useState<HoldingsData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setLoading(true)
    setError('')
    fetch(`/api/holdings/${investorId}`)
      .then((res) => {
        if (!res.ok) throw new Error('Fetch failed')
        return res.json()
      })
      .then((d: HoldingsData) => {
        setData(d)
        setLoading(false)
      })
      .catch(() => {
        setError(t.holdingsError)
        setLoading(false)
      })
  }, [investorId])

  if (loading) {
    return (
      <div className="mt-3 pl-14 text-xs text-text-secondary animate-pulse">
        {t.loadingHoldings}
      </div>
    )
  }

  if (error) {
    return (
      <div className="mt-3 pl-14 text-xs text-red-400">{error}</div>
    )
  }

  if (!data) return null

  const isClassic = data.source === 'Classic Picks'

  return (
    <div className="mt-3 pl-14">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xs text-text-secondary">
          {t.top10}
        </span>
        <span className="text-[10px] px-1.5 py-0.5 rounded bg-morandi-blue/10 text-morandi-blue">
          {data.source}
        </span>
        <span className="text-[10px] text-text-secondary/60 ml-auto">
          {data.asOf}
        </span>
      </div>
      <table className="w-full text-xs">
        <thead>
          <tr className="text-text-secondary/70 border-b border-morandi-border">
            <th className="text-left py-1 font-normal">#</th>
            <th className="text-left py-1 font-normal">{t.company}</th>
            {!isClassic && (
              <>
                <th className="text-right py-1 font-normal">{t.marketValue}</th>
                <th className="text-right py-1 font-normal">{t.weight}</th>
              </>
            )}
          </tr>
        </thead>
        <tbody>
          {data.holdings.map((h) => (
            <tr key={h.rank} className="border-b border-morandi-border/50">
              <td className="py-1.5 text-text-secondary/60">{h.rank}</td>
              <td className="py-1.5 text-text-primary">
                {h.name}
                {h.ticker && (
                  <span className="ml-1.5 text-morandi-blue">{h.ticker}</span>
                )}
              </td>
              {!isClassic && (
                <>
                  <td className="py-1.5 text-right text-text-secondary">
                    {formatValue(h.value)}
                  </td>
                  <td className="py-1.5 text-right text-morandi-blue">
                    {h.weight > 0 ? `${h.weight}%` : '-'}
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
