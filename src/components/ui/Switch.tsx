'use client'

import * as RadixSwitch from '@radix-ui/react-switch'
import { cn } from '@/lib/utils'

interface SwitchProps {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  label?: string
  description?: string
  className?: string
}

export function Switch({ checked, onCheckedChange, label, description, className }: SwitchProps) {
  return (
    <div className={cn('flex items-center justify-between', className)}>
      {(label || description) && (
        <div>
          {label && <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</p>}
          {description && <p className="text-xs text-gray-500 dark:text-gray-500">{description}</p>}
        </div>
      )}
      <RadixSwitch.Root
        checked={checked}
        onCheckedChange={onCheckedChange}
        className={cn(
          'relative inline-flex h-5 w-9 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500',
          checked ? 'bg-brand-500' : 'bg-gray-200 dark:bg-gray-700'
        )}
      >
        <RadixSwitch.Thumb
          className={cn(
            'pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform',
            checked ? 'translate-x-4' : 'translate-x-0'
          )}
        />
      </RadixSwitch.Root>
    </div>
  )
}
