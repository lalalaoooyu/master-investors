import type { Lang } from '../i18n/translations'
import { useLanguage } from '../i18n/LanguageContext'

const langs: { key: Lang; label: string }[] = [
  { key: 'zh', label: '中文' },
  { key: 'en', label: 'EN' },
  { key: 'ja', label: '日本語' },
]

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage()

  return (
    <div className="flex gap-1 bg-white rounded-lg p-1 shadow-sm">
      {langs.map((l) => (
        <button
          key={l.key}
          onClick={() => setLang(l.key)}
          className={`px-3 py-1 text-xs rounded-md transition-all ${
            lang === l.key
              ? 'bg-morandi-blue text-white'
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  )
}
