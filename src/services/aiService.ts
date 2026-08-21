const MODEL_NAME = 'gemini-1.5-flash'

export interface InsightData {
  feasibility: {
    status: 'viable' | 'needs_adjustment' | 'unfeasible'
    content: string
  }
  diagnosis: { content: string }
  suggestions: { items: string[] }
  extraIncome: { items: string[] }
  investment: { items: string[] }
  motivation: { content: string }
}

interface GeminiResponse {
  candidates: {
    content: {
      parts: { text: string }[]
    }
  }[]
}

const API_KEY = String(import.meta.env.VITE_GEMINI_API_KEY || '')
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${API_KEY}`

async function callGeminiAPI(prompt: string) {
  if (!API_KEY) {
    throw new Error('Chave de API do Gemini (VITE_GEMINI_API_KEY) não encontrada no seu arquivo .env.local')
  }

  const response = await fetch(GEMINI_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
    }),
  })

  if (!response.ok) {
    throw new Error(`Erro na chamada da API: ${response.status}`)
  }

  return (await response.json()) as GeminiResponse
}

export async function getInsight(prompt: string): Promise<InsightData> {
  const response = await callGeminiAPI(prompt)
  const rawText = response.candidates[0].content.parts[0].text
  
  // Limpa possíveis marcadores de markdown que o modelo às vezes gera
  const cleanJsonText = rawText
    .replace(/```json/g, '')
    .replace(/```/g, '')
    .trim()

  return JSON.parse(cleanJsonText) as InsightData
}