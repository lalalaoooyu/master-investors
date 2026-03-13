import { useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'

interface Props {
  onSubmit: (question: string) => void
  isLoading: boolean
}

export default function QuestionInput({ onSubmit, isLoading }: Props) {
  const [question, setQuestion] = useState('')
  const { t } = useLanguage()

  const handleSubmit = () => {
    const trimmed = question.trim()
    if (!trimmed || isLoading) return
    onSubmit(trimmed)
    setQuestion('')
  }

  return (
    <div className="bg-white rounded-xl p-6">
      <h2 className="text-text-secondary text-xs font-medium uppercase tracking-wider mb-3">
        {t.yourQuestion}
      </h2>
      <div className="flex flex-wrap gap-2 mb-3">
        {t.presetQuestions.map((q) => (
          <button
            key={q}
            onClick={() => setQuestion(q)}
            disabled={isLoading}
            className="px-3 py-1.5 text-xs rounded-full bg-morandi-blue/10 text-morandi-blue hover:bg-morandi-blue/20 disabled:opacity-40 transition-colors"
          >
            {q}
          </button>
        ))}
      </div>
      <textarea
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleSubmit()
          }
        }}
        placeholder={t.placeholder}
        className="w-full resize-none border border-morandi-border rounded-lg px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:border-morandi-blue transition-colors"
        rows={3}
        disabled={isLoading}
      />
      <div className="flex justify-end mt-3">
        <button
          onClick={handleSubmit}
          disabled={!question.trim() || isLoading}
          className="px-8 py-2.5 bg-morandi-blue text-white text-sm rounded-lg hover:bg-morandi-blue/90 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
        >
          {isLoading ? t.thinking : t.submit}
        </button>
      </div>
    </div>
  )
}
