import type { PropsWithChildren } from 'react'
import type { InsightData } from '@/services/aiService'

interface ContentProps {
  insight: InsightData
}

function Paragraph({ children }: PropsWithChildren) {
  return (
    <p className="text-muted-foreground text-sm leading-relaxed mb-4">{children}</p>
  )
}

function SectionTitle({ children }: PropsWithChildren) {
  return (
    <h3 className="text-foreground mt-6 mb-2 text-sm leading-relaxed font-bold flex items-center gap-2">
      {children}
    </h3>
  )
}

function OrderedList({ items }: { items: string[] }) {
  return (
    <ol className="text-muted-foreground ml-6 list-decimal text-sm leading-relaxed space-y-1 mb-4">
      {items.map((item, index) => (
        <li key={index} className="pl-1">
          {item}
        </li>
      ))}
    </ol>
  )
}

const statusStyles = {
  viable: {
    label: 'Meta viável no prazo',
    className:
      'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  },
  needs_adjustment: {
    label: 'Ajuste necessário',
    className:
      'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  },
  unfeasible: {
    label: 'Meta inviável no prazo',
    className: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  },
}

export function Content({ insight }: ContentProps) {
  const status = statusStyles[insight.feasibility.status] ?? null

  return (
    <div className="flex flex-col gap-2 max-h-[500px] overflow-y-auto pr-2">
      <section className="flex flex-col gap-2 border-b border-border pb-4">
        <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center">
          <span className="text-foreground text-sm font-bold">
            🎯 Viabilidade da Meta
          </span>
          {status && (
            <span
              className={`w-fit rounded-full px-2.5 py-0.5 text-xs font-semibold ${status.className}`}
            >
              {status.label}
            </span>
          )}
        </div>
        <Paragraph>{insight.feasibility.content}</Paragraph>
      </section>

      <section className="border-b border-border pb-4">
        <SectionTitle>💰 Diagnóstico Financeiro</SectionTitle>
        <Paragraph>{insight.diagnosis.content}</Paragraph>
      </section>

      <section className="border-b border-border pb-4">
        <SectionTitle>📋 Sugestões Práticas de Economia</SectionTitle>
        <OrderedList items={insight.suggestions.items} />
      </section>

      <section className="border-b border-border pb-4">
        <SectionTitle>💡 Como Aumentar sua Renda</SectionTitle>
        <OrderedList items={insight.extraIncome.items} />
      </section>

      <section className="border-b border-border pb-4">
        <SectionTitle>🏦 Onde Investir seu Dinheiro</SectionTitle>
        <OrderedList items={insight.investment.items} />
      </section>

      <section className="pt-2">
        <SectionTitle>🚀 Mensagem de Motivação</SectionTitle>
        <Paragraph>{insight.motivation.content}</Paragraph>
      </section>
    </div>
  )
}