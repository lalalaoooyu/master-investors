import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'
import type { Lang, Translations } from './translations'
import { translations } from './translations'

interface LanguageContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  t: Translations
  investorT: (id: string) => Translations['investors']['buffett']
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('lang')
    return (saved as Lang) || 'zh'
  })

  const handleSetLang = (newLang: Lang) => {
    setLang(newLang)
    localStorage.setItem('lang', newLang)
  }

  const t = translations[lang]
  const investorT = (id: string) =>
    t.investors[id as keyof typeof t.investors]

  return (
    <LanguageContext.Provider value={{ lang, setLang: handleSetLang, t, investorT }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
