import type { LucideIcon } from 'lucide-react'

interface CardProps {
  icon: LucideIcon
  label: string
  value: string
  subtitle: string
  variant?: 'default' | 'primary'
}

const variantClasses = {
  default: {
    card: 'bg-card border border-border text-foreground',
    accent: 'text-primary',
    value: 'text-foreground',
    subtitle: 'text-muted-foreground',
  },
  primary: {
    card: 'bg-primary text-primary-foreground border-transparent',
    accent: 'text-primary-foreground',
    value: 'text-primary-foreground',
    subtitle: 'text-primary-foreground/75',
  },
}

export function Card({
  icon: Icon,
  label,
  value,
  subtitle,
  variant = 'default',
}: CardProps) {
  const styles = variantClasses[variant]

  return (
    <div
      className={[
        'rounded-2xl p-6 shadow-[4px_4px_18px_0px_rgba(0,0,0,0.1)] flex flex-col justify-between h-full min-h-[140px]',
        styles.card,
      ].join(' ')}
    >
      <div>
        <div className="mb-3 flex items-center gap-2">
          <Icon size={16} className={`${styles.accent} lucide`} />
          <span
            className={[
              'text-xs font-semibold tracking-widest uppercase',
              styles.accent,
            ].join(' ')}
          >
            {label}
          </span>
        </div>
        <p className={['text-3xl font-bold tracking-tight', styles.value].join(' ')}>
          {value}
        </p>
      </div>
      <p className={['mt-2 text-sm line-clamp-1', styles.subtitle].join(' ')}>
        {subtitle}
      </p>
    </div>
  )
}