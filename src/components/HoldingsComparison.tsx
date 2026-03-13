import { useEffect, useState } from 'react'
import { investors } from '../data/investors'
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

export default function HoldingsComparison() {
  const { t, investorT } = useLanguage()
  const [allData, setAllData] = useState<Map<string, HoldingsData>>(new Map())
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    Promise.all(
      investors.map((inv) =>
        fetch(`/api/holdings/${inv.id}`)
          .then((res) => (res.ok ? res.json() : null))
          .catch(() => null),
      ),
    ).then((results) => {
      const map = new Map<string, HoldingsData>()
      results.forEach((data) => {
        if (data) map.set(data.investorId, data)
      })
      setAllData(map)
      setLoading(false)
    })
  }, [])

  if (loading) {
    return (
      <div className="text-center py-12 text-text-secondary text-sm animate-pulse">
        {t.loadingHoldings}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {investors.map((investor) => {
          const data = allData.get(investor.id)
          const it = investorT(investor.id)
          const isClassic = data?.source === 'Classic Picks'

          return (
            <div key={investor.id} className="bg-white rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm font-medium text-text-primary">
                  {it.name}
                </span>
                {data && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-morandi-blue/10 text-morandi-blue">
                    {data.source}
                  </span>
                )}
                {data && (
                  <span className="text-[10px] text-text-secondary/60 ml-auto">
                    {data.asOf}
                  </span>
                )}
              </div>

              {!data ? (
                <div className="text-xs text-red-400">{t.holdingsError}</div>
              ) : (
                <table className="w-full text-xs">
                  <thead>
                    <tr className="text-text-secondary/70 border-b border-morandi-border">
                      <th className="text-left py-1 font-normal w-6">#</th>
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
                            <span className="ml-1 text-morandi-blue">{h.ticker}</span>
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
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
