import { useState } from 'react'
import type { Investor } from '../data/investors'
import Avatar from './Avatar'
import { useLanguage } from '../i18n/LanguageContext'
import { streamSimplify } from '../api/claude'

interface Props {
  investor: Investor
  content: string
  isStreaming: boolean
}

export default function ResponseBubble({ investor, content, isStreaming }: Props) {
  const { lang, t, investorT } = useLanguage()
  const it = investorT(investor.id)
  const [simplified, setSimplified] = useState('')
  const [isSimplifying, setIsSimplifying] = useState(false)

  const handleSimplify = () => {
    setIsSimplifying(true)
    setSimplified('')
    streamSimplify(
      content,
      lang,
      (text) => setSimplified((prev) => prev + text),
      () => setIsSimplifying(false),
    ).catch(() => {
      setSimplified(t.holdingsError)
      setIsSimplifying(false)
    })
  }

  const showSimplifyBtn = !isStreaming && content && !simplified && !isSimplifying

  return (
    <div className="bg-white rounded-xl p-5 transition-all duration-300">
      <div className="flex items-center gap-3 mb-3">
        <Avatar src={investor.avatar} name={it.name} size="sm" />
        <div>
          <span className="text-text-primary font-medium text-sm">
            {it.name}
          </span>
          <span className="ml-2 text-xs text-morandi-blue">{it.title}</span>
        </div>
      </div>
      <div className="pl-12 text-sm text-text-primary/85 leading-relaxed whitespace-pre-wrap">
        {content}
        {isStreaming && (
          <span className="inline-block w-1.5 h-4 bg-morandi-blue/60 ml-0.5 animate-pulse" />
        )}
      </div>

      {showSimplifyBtn && (
        <div className="pl-12 mt-2">
          <button
            onClick={handleSimplify}
            className="text-xs px-3 py-1 rounded-full bg-morandi-blue/10 text-morandi-blue hover:bg-morandi-blue/20 transition-colors"
          >
            {t.simplifyBtn}
          </button>
        </div>
      )}

      {(isSimplifying || simplified) && (
        <div className="pl-12 mt-3 p-3 rounded-lg bg-morandi-bg/60 border border-morandi-border/50">
          <span className="text-[10px] text-morandi-blue font-medium uppercase tracking-wider">
            {t.simplifyLabel}
          </span>
          <p className="text-xs text-text-primary/80 leading-relaxed mt-1 whitespace-pre-wrap">
            {simplified}
            {isSimplifying && (
              <span className="inline-block w-1 h-3 bg-morandi-blue/60 ml-0.5 animate-pulse" />
            )}
          </p>
        </div>
      )}
    </div>
  )
}
