import type { Investor } from '../data/investors'
import Avatar from './Avatar'
import HoldingsPanel from './HoldingsPanel'
import { useLanguage } from '../i18n/LanguageContext'

interface Props {
  investor: Investor
  isExpanded: boolean
  onToggle: () => void
}

export default function InvestorCard({ investor, isExpanded, onToggle }: Props) {
  const { investorT } = useLanguage()
  const it = investorT(investor.id)

  return (
    <div
      className="bg-white rounded-xl p-5 cursor-pointer transition-all duration-200 hover:shadow-md"
      onClick={onToggle}
    >
      <div className="flex items-center gap-3">
        <Avatar src={investor.avatar} name={it.name} />
        <div className="flex-1 min-w-0">
          <h3 className="text-text-primary font-medium text-sm leading-tight">
            {it.name}
          </h3>
          <p className="text-text-secondary text-xs mt-0.5">{it.title}</p>
        </div>
        <span
          className="inline-block px-2 py-0.5 text-xs rounded-full bg-morandi-bg text-morandi-blue"
        >
          {it.style}
        </span>
      </div>
      {isExpanded && (
        <>
          <p className="text-text-secondary text-xs leading-relaxed mt-3 pl-10 md:pl-14">
            {it.philosophy}
          </p>
          <HoldingsPanel investorId={investor.id} />
        </>
      )}
    </div>
  )
}
