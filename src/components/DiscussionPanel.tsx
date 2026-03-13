import type { Investor } from '../data/investors'
import ResponseBubble from './ResponseBubble'
import { useLanguage } from '../i18n/LanguageContext'

interface Response {
  investorId: string
  content: string
  isStreaming: boolean
}

interface Props {
  responses: Response[]
  investors: Investor[]
  question: string | null
}

export default function DiscussionPanel({ responses, investors, question }: Props) {
  const { t } = useLanguage()

  if (!question) {
    return (
      <div className="flex-1 flex items-center justify-center text-text-secondary/40 text-sm py-20">
        {t.emptyHint}
      </div>
    )
  }

  return (
    <div className="flex-1 space-y-4">
      <div className="bg-morandi-blue/5 rounded-xl px-5 py-4">
        <p className="text-xs text-text-secondary mb-1">{t.currentQuestion}</p>
        <p className="text-sm text-text-primary font-medium">{question}</p>
      </div>

      <div className="flex items-center gap-3 px-1">
        <div className="h-px flex-1 bg-morandi-border" />
        <span className="text-xs text-text-secondary">{t.discussion}</span>
        <div className="h-px flex-1 bg-morandi-border" />
      </div>

      {responses.map((response) => {
        const investor = investors.find((i) => i.id === response.investorId)
        if (!investor) return null
        return (
          <ResponseBubble
            key={response.investorId}
            investor={investor}
            content={response.content}
            isStreaming={response.isStreaming}
          />
        )
      })}
    </div>
  )
}
