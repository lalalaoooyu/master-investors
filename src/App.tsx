import { useState, useCallback } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import InvestorPanel from './components/InvestorPanel'
import QuestionInput from './components/QuestionInput'
import DiscussionPanel from './components/DiscussionPanel'
import HoldingsComparison from './components/HoldingsComparison'
import InvestmentGuide from './components/InvestmentGuide'
import { investors } from './data/investors'
import type { Lang } from './i18n/translations'
import { mockSets, defaultResponses } from './data/mockResponses'
import { streamInvestorResponse } from './api/claude'
import { useLanguage } from './i18n/LanguageContext'

type Tab = 'qa' | 'holdings' | 'guide'

interface Response {
  investorId: string
  content: string
  isStreaming: boolean
}

function getMockResponse(question: string, investorId: string, lang: Lang): string {
  const q = question.toLowerCase()
  for (const set of mockSets) {
    if (set.match.some((m) => q.includes(m.toLowerCase()))) {
      return set.responses[investorId]?.[lang] || defaultResponses[investorId]?.[lang] || ''
    }
  }
  return defaultResponses[investorId]?.[lang] || ''
}

function simulateStream(
  text: string,
  onChunk: (chunk: string) => void,
  onDone: () => void,
): () => void {
  let i = 0
  const chunkSize = 3 + Math.floor(Math.random() * 3) // 3-5 chars per tick
  const baseDelay = 20 + Math.floor(Math.random() * 15) // 20-35ms
  let timer: ReturnType<typeof setTimeout>

  function tick() {
    if (i >= text.length) {
      onDone()
      return
    }
    const end = Math.min(i + chunkSize, text.length)
    onChunk(text.slice(i, end))
    i = end
    // Add longer pause at newlines for natural feel
    const delay = text[i - 1] === '\n' ? baseDelay * 4 : baseDelay
    timer = setTimeout(tick, delay)
  }

  // Stagger start: random 200-800ms delay per investor
  timer = setTimeout(tick, 200 + Math.random() * 600)
  return () => clearTimeout(timer)
}

export default function App() {
  const { lang, t } = useLanguage()
  const [tab, setTab] = useState<Tab>('qa')
  const [responses, setResponses] = useState<Response[]>([])
  const [currentQuestion, setCurrentQuestion] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = useCallback(async (question: string) => {
    setIsLoading(true)
    setCurrentQuestion(question)

    const initialResponses = investors.map((inv) => ({
      investorId: inv.id,
      content: '',
      isStreaming: true,
    }))
    setResponses(initialResponses)

    const promises = investors.map((investor) =>
      streamInvestorResponse(
        investor.id,
        question,
        (text) => {
          setResponses((prev) =>
            prev.map((r) =>
              r.investorId === investor.id
                ? { ...r, content: r.content + text }
                : r,
            ),
          )
        },
        () => {
          setResponses((prev) =>
            prev.map((r) =>
              r.investorId === investor.id
                ? { ...r, isStreaming: false }
                : r,
            ),
          )
        },
      ).catch(() => {
        // API failed — fall back to mock with simulated streaming
        const mockText = getMockResponse(question, investor.id, lang)
        return new Promise<void>((resolve) => {
          simulateStream(
            mockText,
            (chunk) => {
              setResponses((prev) =>
                prev.map((r) =>
                  r.investorId === investor.id
                    ? { ...r, content: r.content + chunk }
                    : r,
                ),
              )
            },
            () => {
              setResponses((prev) =>
                prev.map((r) =>
                  r.investorId === investor.id
                    ? { ...r, isStreaming: false }
                    : r,
                ),
              )
              resolve()
            },
          )
        })
      }),
    )

    await Promise.all(promises)
    setIsLoading(false)
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 md:px-6 pb-12">
        <div className="flex gap-3 mb-6 border-b border-morandi-border">
          <button
            onClick={() => setTab('qa')}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              tab === 'qa'
                ? 'text-morandi-blue border-b-2 border-morandi-blue'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            {t.tabQA}
          </button>
          <button
            onClick={() => setTab('holdings')}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              tab === 'holdings'
                ? 'text-morandi-blue border-b-2 border-morandi-blue'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            {t.tabHoldings}
          </button>
          <button
            onClick={() => setTab('guide')}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              tab === 'guide'
                ? 'text-morandi-blue border-b-2 border-morandi-blue'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            {t.tabGuide}
          </button>
        </div>

        {tab === 'qa' && (
          <div className="flex flex-col md:flex-row gap-6">
            <InvestorPanel />

            <div className="flex-1 min-w-0 space-y-4">
              <QuestionInput onSubmit={handleSubmit} isLoading={isLoading} />
              <DiscussionPanel
                responses={responses}
                investors={investors}
                question={currentQuestion}
              />
            </div>
          </div>
        )}
        {tab === 'holdings' && <HoldingsComparison />}
        {tab === 'guide' && <InvestmentGuide />}
      </main>

      <Footer />
    </div>
  )
}
