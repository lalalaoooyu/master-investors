import { useLanguage } from '../i18n/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="text-center py-8 px-6 border-t border-morandi-border">
      <p className="text-text-secondary text-sm">
        {t.copyright}
      </p>
      <div className="flex justify-center gap-6 mt-3">
        <a
          href="https://lalalaoooyu.github.io/alice-intro/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-morandi-blue hover:text-text-primary text-sm transition-colors"
        >
          Portfolio
        </a>
        <a
          href="https://github.com/lalalaoooyu"
          target="_blank"
          rel="noopener noreferrer"
          className="text-morandi-blue hover:text-text-primary text-sm transition-colors"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/jiatian-yu-7223b9232/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-morandi-blue hover:text-text-primary text-sm transition-colors"
        >
          LinkedIn
        </a>
      </div>
    </footer>
  )
}
