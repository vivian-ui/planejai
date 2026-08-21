import 'react-loading-skeleton/dist/skeleton.css'
import Skeleton from 'react-loading-skeleton'
import { useInsight } from '@/hooks/useInsight'
import { Error } from '../Insights/Error'
import { Content } from '../Insights/Content'

interface AIInsightCardProps {
  simulationId: string
}

export function AIInsightsCard({ simulationId }: AIInsightCardProps) {
  const { insight, isLoading, error, fetchInsight } = useInsight(simulationId)

  return (
    <div className="bg-card rounded-2xl p-6 shadow-[4px_4px_18px_0px_rgba(0,0,0,0.1)] border border-border flex flex-col h-full min-h-[400px] w-full">
      <div className="mb-4 flex items-center gap-2 border-b border-border pb-3">
        <span className="text-xl">✨</span>
        <span className="text-primary text-xs font-bold tracking-widest uppercase">
          Insight Financeiro Personalizado da IA
        </span>
      </div>

      {isLoading && (
        <div className="flex-1 flex flex-col gap-4 w-full">
          <Skeleton
            count={1}
            height={30}
            baseColor="var(--skeleton-base-color)"
            highlightColor="var(--skeleton-highlight-color)"
            className="rounded-lg"
          />
          <Skeleton
            count={8}
            baseColor="var(--skeleton-base-color)"
            highlightColor="var(--skeleton-highlight-color)"
            className="rounded-lg"
          />
        </div>
      )}
      
      {!isLoading && error && (
        <div className="flex-1 flex items-center justify-center w-full">
          <Error
            simulationId={simulationId}
            message={error}
            onRetry={() => fetchInsight(simulationId)}
          />
        </div>
      )}
      
      {!isLoading && insight && !error && (
        <div className="flex-1 w-full">
          <Content insight={insight} />
        </div>
      )}
    </div>
  )
}