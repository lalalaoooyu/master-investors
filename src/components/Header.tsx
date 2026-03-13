import { useLanguage } from '../i18n/LanguageContext'
import LanguageSwitcher from './LanguageSwitcher'

export default function Header() {
  const { t } = useLanguage()

  return (
    <header className="text-center py-8 md:py-12 px-4 md:px-6 relative">
      <div className="absolute top-4 right-4 md:top-6 md:right-6">
        <LanguageSwitcher />
      </div>
      <h1 className="font-serif text-2xl md:text-4xl font-semibold text-text-primary tracking-tight">
        {t.title}
      </h1>
      <p className="text-text-secondary text-base mt-2">
        {t.subtitle}
      </p>
    </header>
  )
}
