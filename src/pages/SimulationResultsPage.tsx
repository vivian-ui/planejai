import { useParams, useNavigate } from 'react-router-dom'
import { useSimulationStorage } from '@/hooks/useSimulationStorage'
import { calcMonthlySavings } from '@/utils/simulation'
import { PageHero } from '@/components/shared/PageHero'
import { Card } from '@/components/features/SimulationResults/Card'
import { AIInsightsCard } from '@/components/features/SimulationResults/AIInsightCardProps'
import { Goal, CalendarClock, PiggyBank, Wallet, CreditCard, Landmark, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/shared/Button'

export function SimulationResultsPage() {
  const { id } = useParams<{ id: string }>()
  const { getFormData } = useSimulationStorage()
  const navigate = useNavigate()
  const data = id ? getFormData(id) : null

  if (!data) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-10 sm:py-14 text-center flex flex-col items-center gap-4">
        <p className="text-red-500 font-bold">Simulação não encontrada.</p>
        <Button variant="secondary" onClick={() => navigate('/')}>Voltar ao Início</Button>
      </main>
    )
  }

  const monthlySavings = calcMonthlySavings(data)

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <div className="mb-4">
        <Button variant="ghost" icon={ArrowLeft} onClick={() => navigate('/')} className="pl-0">
          Voltar ao formulário
        </Button>
      </div>
      <PageHero
        title="Resultado da sua simulação"
        subtitle="Com base no seu perfil financeiro e objetivos."
      />
      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card
          icon={Goal}
          label="Custo da Meta"
          value={data.goalAmount}
          subtitle={data.goalName}
        />
        <Card
          icon={CalendarClock}
          label="Prazo"
          value={`${data.goalDeadline} meses`}
          subtitle="Prazo para atingir a meta"
        />
        <Card
          variant="primary"
          icon={PiggyBank}
          label="Economia mensal"
          value={`R$ ${monthlySavings.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          subtitle="Economia líquida estimada"
        />
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="order-2 lg:order-1 lg:col-span-2">
          <AIInsightsCard simulationId={data.id} />
        </div>
        <div className="order-1 flex flex-col gap-6 lg:order-2">
          <Card
            icon={Wallet}
            label="Renda mensal"
            value={data.income}
            subtitle="Renda total bruta por mês"
          />
          <Card
            icon={CreditCard}
            label="Custos Fixos de Vida"
            value={data.expenses}
            subtitle="Gastos essenciais por mês"
          />
          <Card
            icon={Landmark}
            label="Dívidas / Parcelas"
            value={data.debts}
            subtitle="Valor comprometido em parcelas/depósitos"
          />
        </div>
      </div>
    </main>
  )
}