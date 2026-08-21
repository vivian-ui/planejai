import { type SimulationFormData } from '@/data/simulation'
import { type InsightData } from '@/services/aiService'

export type SimulationRecord = SimulationFormData & {
  id: string
  insight?: InsightData
}

const LOCAL_STORAGE_KEY = 'simulation-data'

export function useSimulationStorage() {
  const saveFormData = (formData: SimulationFormData) => {
    const id = crypto.randomUUID()
    const record: SimulationRecord = { ...formData, id }

    const storage = localStorage.getItem(LOCAL_STORAGE_KEY)
    const savedData = storage ? (JSON.parse(storage) as SimulationRecord[]) : []

    localStorage.setItem(
      LOCAL_STORAGE_KEY,
      JSON.stringify([...savedData, record]),
    )
    return id
  }

  const getFormData = (id: string): SimulationRecord | null => {
    const storage = localStorage.getItem(LOCAL_STORAGE_KEY)
    if (!storage) return null

    const savedData = JSON.parse(storage) as SimulationRecord[]
    return savedData.find((record) => record.id === id) || null
  }

  const updateSimulation = (id: string, data: SimulationRecord) => {
    const storage = localStorage.getItem(LOCAL_STORAGE_KEY)
    const savedData = storage ? (JSON.parse(storage) as SimulationRecord[]) : []

    const updated = savedData.map((record) =>
      record.id === id ? { ...data } : record,
    )

    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated))
  }

    const getAllSimulations = (): SimulationRecord[] => {
    const storage = localStorage.getItem(LOCAL_STORAGE_KEY)
    if (!storage) return []
    try {
      return JSON.parse(storage) as SimulationRecord[]
    } catch {
      return []
    }
  }

  const deleteSimulation = (id: string) => {
    const storage = localStorage.getItem(LOCAL_STORAGE_KEY)
    if (!storage) return
    try {
      const savedData = JSON.parse(storage) as SimulationRecord[]
      const filtered = savedData.filter((record) => record.id !== id)
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(filtered))
    } catch (e) {
      console.error("Erro ao deletar simulação", e)
    }
  }

  return { saveFormData, getFormData, updateSimulation, getAllSimulations, deleteSimulation }
}