import * as RadixProgress from '@radix-ui/react-progress'
import { cn } from '@/lib/utils'

interface ProgressProps {
  value: number // 0–100
  className?: string
  indicatorClassName?: string
  label?: string
  showValue?: boolean
}

export function Progress({ value, className, indicatorClassName, label, showValue }: ProgressProps) {
  const clamped = Math.min(100, Math.max(0, value))
  return (
    <div className="w-full">
      {(label || showValue) && (
        <div className="flex items-center justify-between mb-1.5">
          {label && <span className="text-xs text-gray-600 dark:text-gray-400">{label}</span>}
          {showValue && (
            <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{clamped}%</span>
          )}
        </div>
      )}
      <RadixProgress.Root
        value={clamped}
        className={cn(
          'relative h-1.5 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800',
          className
        )}
      >
        <RadixProgress.Indicator
          className={cn('h-full rounded-full transition-all duration-500 bg-brand-500', indicatorClassName)}
          style={{ width: `${clamped}%` }}
        />
      </RadixProgress.Root>
    </div>
  )
}
