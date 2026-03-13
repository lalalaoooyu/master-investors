import Anthropic from '@anthropic-ai/sdk'
import express from 'express'
import cors from 'cors'
import { investors } from './investors.js'
import { fetchHoldings } from './holdings.js'

const app = express()
app.use(cors())
app.use(express.json())

const client = new Anthropic()

// Holdings API
app.get('/api/holdings/:investorId', async (req, res) => {
  const { investorId } = req.params
  try {
    const data = await fetchHoldings(investorId)
    res.json(data)
  } catch (error) {
    console.error('Holdings fetch error:', error)
    res.status(500).json({ error: 'Failed to fetch holdings' })
  }
})

app.post('/api/ask', async (req, res) => {
  const { investorId, question } = req.body

  if (!investorId || !question) {
    res.status(400).json({ error: 'Missing investorId or question' })
    return
  }

  const investor = investors.find((i) => i.id === investorId)
  if (!investor) {
    res.status(404).json({ error: 'Investor not found' })
    return
  }

  res.setHeader('Content-Type', 'text/plain; charset=utf-8')
  res.setHeader('Cache-Control', 'no-cache')
  res.setHeader('Connection', 'keep-alive')

  try {
    const stream = await client.messages.stream({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      system: investor.systemPrompt,
      messages: [{ role: 'user', content: question }],
    })

    for await (const event of stream) {
      if (
        event.type === 'content_block_delta' &&
        event.delta.type === 'text_delta'
      ) {
        res.write(event.delta.text)
      }
    }

    res.end()
  } catch (error) {
    console.error('Claude API error:', error)
    if (!res.headersSent) {
      res.status(500).json({ error: 'Failed to generate response' })
    } else {
      res.end()
    }
  }
})

// Simplify API - translate investor response to plain language
app.post('/api/simplify', async (req, res) => {
  const { content, lang } = req.body

  if (!content) {
    res.status(400).json({ error: 'Missing content' })
    return
  }

  const systemPrompts: Record<string, string> = {
    zh: '你是一位投资知识科普老师。请用简单易懂的大白话重新解释以下投资分析内容，面向完全没有投资经验的初学者。不要遗漏关键信息，但要去掉术语，用生活中的比喻替代。保持在150字以内。',
    en: 'You are an investment educator. Re-explain the following investment analysis in simple, everyday language for complete beginners. Keep key information but replace jargon with everyday analogies. Keep it under 100 words.',
    ja: 'あなたは投資の先生です。以下の投資分析を、投資経験のない初心者向けに、わかりやすい日常的な言葉で説明し直してください。重要な情報は省かず、専門用語は日常の例えに置き換えてください。150文字以内で。',
  }

  res.setHeader('Content-Type', 'text/plain; charset=utf-8')
  res.setHeader('Cache-Control', 'no-cache')
  res.setHeader('Connection', 'keep-alive')

  try {
    const stream = await client.messages.stream({
      model: 'claude-sonnet-4-6',
      max_tokens: 512,
      system: systemPrompts[lang] || systemPrompts.zh,
      messages: [{ role: 'user', content }],
    })

    for await (const event of stream) {
      if (
        event.type === 'content_block_delta' &&
        event.delta.type === 'text_delta'
      ) {
        res.write(event.delta.text)
      }
    }

    res.end()
  } catch (error) {
    console.error('Simplify API error:', error)
    if (!res.headersSent) {
      res.status(500).json({ error: 'Failed to simplify' })
    } else {
      res.end()
    }
  }
})

const PORT = 3001
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
