import { cn } from '@/lib/utils'
import { Priority } from '@/types'
import { PRIORITY_COLORS } from '@/lib/constants'

interface BadgeProps {
  children: React.ReactNode
  className?: string
  variant?: 'default' | 'outline'
}

export function Badge({ children, className, variant = 'default' }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 text-xs font-medium rounded-md px-2 py-0.5',
        variant === 'default'
          ? 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
          : 'border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400',
        className
      )}
    >
      {children}
    </span>
  )
}

export function PriorityBadge({ priority }: { priority: Priority }) {
  const colors = PRIORITY_COLORS[priority]
  const labels = { low: 'Low', medium: 'Medium', high: 'High' }
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 text-xs font-medium rounded-md px-2 py-0.5',
        colors.bg,
        colors.text
      )}
    >
      <span className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', colors.dot)} />
      {labels[priority]}
    </span>
  )
}
