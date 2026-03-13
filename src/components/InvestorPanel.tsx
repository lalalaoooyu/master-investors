import { useState } from 'react'
import { investors } from '../data/investors'
import InvestorCard from './InvestorCard'
import { useLanguage } from '../i18n/LanguageContext'

export default function InvestorPanel() {
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const { t } = useLanguage()

  return (
    <aside className="w-full md:w-80 md:shrink-0 space-y-3">
      <h2 className="text-text-secondary text-xs font-medium uppercase tracking-wider px-1 mb-4">
        {t.advisorTeam}
      </h2>
      {investors.map((investor) => (
        <InvestorCard
          key={investor.id}
          investor={investor}
          isExpanded={expandedId === investor.id}
          onToggle={() =>
            setExpandedId(expandedId === investor.id ? null : investor.id)
          }
        />
      ))}
    </aside>
  )
}
