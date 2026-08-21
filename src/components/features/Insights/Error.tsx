import { RefreshCw } from 'lucide-react'
import { Button } from '../../shared/Button'

interface ErrorProps {
  simulationId: string
  message: string
  onRetry: () => void
}

export function Error({ simulationId, message, onRetry }: ErrorProps) {
  if (!simulationId || !message) {
    return null
  }

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
      <p className="text-sm text-red-500 font-semibold max-w-md">⚠️ {message}</p>
      <Button
        variant="primary"
        className="px-6 py-2.5 rounded-xl"
        icon={RefreshCw}
        onClick={onRetry}
      >
        Tentar novamente
      </Button>
    </div>
  )
}