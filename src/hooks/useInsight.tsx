import { useCallback, useEffect, useState, useRef } from 'react'
import { buildAIPrompt } from '@/data/aiPrompt'
import { useSimulationStorage, type SimulationRecord } from '@/hooks/useSimulationStorage'
import { getInsight, type InsightData } from '@/services/aiService'

export function useInsight(id: string) {
  const isRequestPending = useRef(false)
  const { getFormData, updateSimulation } = useSimulationStorage()
  
  const [insight, setInsight] = useState<InsightData | null>(() => {
    const simulation = getFormData(id)
    return simulation?.insight || null
  })
  
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchInsight = useCallback(
    async (simulationId: string) => {
      const simulation = getFormData(simulationId)

      if (!simulation) {
        setError('Simulação não encontrada.')
        return
      }

      isRequestPending.current = true
      setIsLoading(true)
      setError(null)

      try {
        const prompt = buildAIPrompt(simulation)
        const data = await getInsight(prompt)
        
        // Sincroniza e salva o insight de volta no local storage como cache
        const updatedRecord: SimulationRecord = { ...simulation, insight: data }
        updateSimulation(simulationId, updatedRecord)
        
        setInsight(data)
        return data
      } catch (err: any) {
        setError(err.message || 'Erro ao gerar o diagnóstico pelo Gemini AI. Verifique se seu arquivo .env.local tem uma chave válida e tente novamente.')
      } finally {
        isRequestPending.current = false
        setIsLoading(false)
      }
    },
    [getFormData, updateSimulation]
  )

  useEffect(() => {
    if (insight || isLoading || isRequestPending.current || error) {
      return
    }

    fetchInsight(id).then((data) => {
      isRequestPending.current = false
      if (!data) return
      setInsight(data)
    })
  }, [id, insight, isLoading, error, fetchInsight])

  return { insight, isLoading, error, fetchInsight }
}