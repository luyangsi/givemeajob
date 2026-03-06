'use client'

import { useHabits } from '@/context/HabitsContext'
import { EmptyState } from '@/components/ui/EmptyState'
import { cn } from '@/lib/utils'
import { Repeat2, Flame } from 'lucide-react'
import Link from 'next/link'

export function HabitSummary() {
  const { habits, checkIn, isCheckedIn } = useHabits()

  return (
    <div className="card">
      <div className="px-5 py-4 flex items-center justify-between border-b border-gray-100 dark:border-[#2e2e36]">
        <h2 className="text-sm font-semibold text-gray-900 dark:text-white">Today&apos;s Habits</h2>
        <Link href="/habits" className="text-xs text-brand-500 hover:text-brand-600 font-medium">
          View all
        </Link>
      </div>
      <div className="p-4">
        {habits.length === 0 ? (
          <EmptyState
            icon={<Repeat2 className="w-5 h-5" />}
            title="No habits yet"
            description="Start tracking habits to build consistency."
          />
        ) : (
          <div className="space-y-2">
            {habits.slice(0, 5).map((habit) => {
              const checked = isCheckedIn(habit)
              return (
                <div key={habit.id} className="flex items-center gap-3 py-1">
                  <button
                    onClick={() => checkIn(habit.id)}
                    className={cn(
                      'w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 border-2 transition-all',
                      checked
                        ? 'border-transparent text-white'
                        : 'border-gray-200 dark:border-gray-700'
                    )}
                    style={checked ? { backgroundColor: habit.color, borderColor: habit.color } : {}}
                  >
                    {checked && (
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 12 12" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M2 6l3 3 5-5" />
                      </svg>
                    )}
                  </button>
                  <span
                    className={cn(
                      'flex-1 text-sm font-medium',
                      checked ? 'text-gray-400 dark:text-gray-500 line-through' : 'text-gray-700 dark:text-gray-300'
                    )}
                  >
                    {habit.name}
                  </span>
                  {habit.currentStreak > 0 && (
                    <span className="flex items-center gap-0.5 text-xs font-medium text-orange-500">
                      <Flame className="w-3 h-3" />
                      {habit.currentStreak}
                    </span>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
