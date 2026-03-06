'use client'

import { useState } from 'react'
import * as Popover from '@radix-ui/react-popover'
import { DayPicker } from 'react-day-picker'
import { CalendarDays, X } from 'lucide-react'
import { format, parseISO, isValid } from 'date-fns'
import { cn } from '@/lib/utils'
import 'react-day-picker/dist/style.css'

interface DatePickerProps {
  label?: string
  value: string | null
  onChange: (date: string | null) => void
  placeholder?: string
  className?: string
}

export function DatePicker({ label, value, onChange, placeholder = 'Pick a date', className }: DatePickerProps) {
  const [open, setOpen] = useState(false)

  const selected = value && isValid(parseISO(value)) ? parseISO(value) : undefined

  const handleSelect = (day: Date | undefined) => {
    if (day) {
      onChange(format(day, 'yyyy-MM-dd'))
    } else {
      onChange(null)
    }
    setOpen(false)
  }

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
          {label}
        </label>
      )}
      <Popover.Root open={open} onOpenChange={setOpen}>
        <Popover.Trigger asChild>
          <button
            type="button"
            className={cn(
              'flex items-center gap-2 w-full text-sm bg-white dark:bg-[#1a1a1f] border border-gray-200 dark:border-[#2e2e36] rounded-lg px-3 py-2 text-left transition-colors hover:border-gray-300 dark:hover:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-500',
              !selected && 'text-gray-400 dark:text-gray-600',
              selected && 'text-gray-900 dark:text-gray-100',
              className
            )}
          >
            <CalendarDays className="w-4 h-4 flex-shrink-0 text-gray-400" />
            <span className="flex-1">
              {selected ? format(selected, 'MMM d, yyyy') : placeholder}
            </span>
            {selected && (
              <span
                onClick={(e) => { e.stopPropagation(); onChange(null) }}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </span>
            )}
          </button>
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Content
            className="z-50 bg-white dark:bg-[#1a1a1f] border border-gray-200 dark:border-[#2e2e36] rounded-xl shadow-xl p-2"
            sideOffset={4}
            align="start"
          >
            <DayPicker
              mode="single"
              selected={selected}
              onSelect={handleSelect}
              className="rdp-custom"
            />
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    </div>
  )
}
