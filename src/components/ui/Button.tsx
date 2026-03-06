import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'destructive' | 'outline'
  size?: 'sm' | 'md' | 'lg'
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center gap-1.5 font-medium rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-1 disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap',
          {
            // Sizes
            'text-xs px-2.5 py-1.5': size === 'sm',
            'text-sm px-3.5 py-2': size === 'md',
            'text-sm px-5 py-2.5': size === 'lg',
            // Variants
            'bg-brand-500 text-white hover:bg-brand-600 active:bg-brand-700': variant === 'primary',
            'bg-gray-100 dark:bg-[#222228] text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-[#2a2a32]': variant === 'secondary',
            'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-[#222228] hover:text-gray-800 dark:hover:text-gray-200': variant === 'ghost',
            'bg-red-500 text-white hover:bg-red-600': variant === 'destructive',
            'border border-gray-200 dark:border-[#2e2e36] bg-transparent text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#1a1a1f]': variant === 'outline',
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    )
  }
)
Button.displayName = 'Button'
