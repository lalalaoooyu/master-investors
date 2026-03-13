import { useMemo } from 'react'
import { investmentTerms } from '../data/terms'
import type { Lang } from '../i18n/translations'

interface Props {
  text: string
  lang: Lang
}

export default function TermHighlighter({ text, lang }: Props) {
  const { regex, termMap } = useMemo(() => {
    const map = new Map<string, string>()

    for (const t of investmentTerms) {
      const variations = t.term[lang]
      const definition = t.definition[lang]
      for (const v of variations) {
        map.set(v.toLowerCase(), definition)
      }
    }

    // Sort by length descending so longer terms match first
    const allTerms = [...map.keys()].sort((a, b) => b.length - a.length)
    const escaped = allTerms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    const pattern = new RegExp(`(${escaped.join('|')})`, 'gi')

    return { regex: pattern, termMap: map }
  }, [lang])

  const parts = text.split(regex)

  return (
    <>
      {parts.map((part, i) => {
        const definition = termMap.get(part.toLowerCase())
        if (!definition) return part

        return (
          <span key={i} className="relative group/term inline">
            <span className="underline decoration-dotted decoration-morandi-blue/40 underline-offset-2 cursor-help">
              {part}
            </span>
            <span className="invisible opacity-0 group-hover/term:visible group-hover/term:opacity-100 transition-all duration-200 absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 sm:w-56 p-3 bg-white shadow-lg rounded-lg text-xs text-text-primary/85 leading-relaxed z-50 border border-morandi-border/50 pointer-events-none">
              <span className="font-medium text-morandi-blue block mb-1">{part}</span>
              {definition}
              <span className="absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-white" />
            </span>
          </span>
        )
      })}
    </>
  )
}
