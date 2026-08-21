import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSimulationStorage, type SimulationRecord } from '@/hooks/useSimulationStorage'
import { PageHero } from '@/components/shared/PageHero'
import { Button } from '@/components/shared/Button'
import { Trash2, Eye, Calendar, Target, DollarSign, Wallet, ArrowLeft } from 'lucide-react'
import { calcMonthlySavings } from '@/utils/simulation'

export function HistoryPage() {
  const navigate = useNavigate()
  const { getAllSimulations, deleteSimulation } = useSimulationStorage()
  const [simulations, setSimulations] = useState<SimulationRecord[]>([])

  useEffect(() => {
    setSimulations(getAllSimulations())
  }, [])

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir esta simulação do seu histórico?')) {
      deleteSimulation(id)
      setSimulations(prev => prev.filter(item => item.id !== id))
    }
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:py-14 w-full">
      <div className="mb-4">
        <Button variant="ghost" icon={ArrowLeft} onClick={() => navigate('/')} className="pl-0">
          Voltar ao início
        </Button>
      </div>

      <PageHero
        title="Seu Histórico de Planejamentos"
        subtitle="Veja, gerencie e revisite os planos e simulações financeiras que você já realizou."
      />

      {simulations.length === 0 ? (
        <div className="bg-card border border-border rounded-2xl p-10 text-center flex flex-col items-center gap-4 shadow-[4px_4px_18px_0px_rgba(0,0,0,0.05)] max-w-2xl mx-auto">
          <span className="text-5xl" role="img" aria-label="Porquinho poupando">🐷</span>
          <h2 className="text-xl font-bold text-foreground">Nenhuma simulação por aqui...</h2>
          <p className="text-muted-foreground text-sm leading-relaxed max-w-md">
            Você ainda não tem nenhum objetivo cadastrado. Responda ao nosso formulário rápido para salvar seu primeiro planejamento!
          </p>
          <Button variant="primary" icon={Target} onClick={() => navigate('/')} className="mt-2 px-6 py-3">
            Criar Minha Primeira Simulação
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          {simulations.map((sim) => {
            const savings = calcMonthlySavings(sim)
            return (
              <div
                key={sim.id}
                className="bg-card border border-border rounded-2xl p-6 shadow-[4px_4px_18px_0px_rgba(0,0,0,0.05)] hover:shadow-[4px_4px_22px_0px_rgba(0,0,0,0.08)] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-primary/10 text-primary p-2.5 rounded-xl">
                        <Target size={22} className="lucide" />
                      </div>
                      <div>
                        <h3 className="font-bold text-foreground text-lg leading-tight line-clamp-1">
                          {sim.goalName}
                        </h3>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          Planejamento Gravado
                        </p>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => handleDelete(sim.id)}
                      className="text-muted-foreground hover:text-red-500 hover:bg-red-500/10 p-2 rounded-xl transition-colors cursor-pointer border-0 bg-transparent"
                      title="Excluir do histórico"
                    >
                      <Trash2 size={18} className="lucide" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-4 py-4 border-y border-border mb-4">
                    <div className="flex flex-col">
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <DollarSign size={12} /> Custo total
                      </span>
                      <span className="text-sm font-semibold text-foreground mt-0.5">
                        {sim.goalAmount}
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar size={12} /> Prazo
                      </span>
                      <span className="text-sm font-semibold text-foreground mt-0.5">
                        {sim.goalDeadline} meses
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Wallet size={12} /> Renda bruta
                      </span>
                      <span className="text-sm font-semibold text-foreground mt-0.5">
                        {sim.income}
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs text-primary font-semibold flex items-center gap-1">
                        💸 Sobra líquida
                      </span>
                      <span className="text-sm font-bold text-primary mt-0.5">
                        R$ {savings.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center mt-2">
                  <span className="text-xs text-muted-foreground font-medium">
                    {sim.insight ? '✨ Diagnóstico IA Salvo' : '⏳ Sem diagnóstico'}
                  </span>
                  <Button
                    variant="secondary"
                    icon={Eye}
                    onClick={() => navigate(`/resultado/${sim.id}`)}
                    className="py-2 px-4 rounded-xl text-xs font-semibold"
                  >
                    Ver Detalhes
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </main>
  )
}
