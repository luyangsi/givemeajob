'use client'

import { Habit } from '@/types'
import { useHabits } from '@/context/HabitsContext'
import { format, subDays } from 'date-fns'
import { cn } from '@/lib/utils'
import { Flame, MoreHorizontal, Pencil, Trash2 } from 'lucide-react'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'

const ICON_EMOJIS: Record<string, string> = {
  Zap: '⚡', Heart: '❤️', BookOpen: '📖', Dumbbell: '💪', Coffee: '☕',
  Music: '🎵', Moon: '🌙', Sun: '☀️', Droplets: '💧', Apple: '🍎',
  Bike: '🚴', Pencil: '✏️', Smile: '😊', Star: '⭐', Target: '🎯',
}

interface HabitCardProps {
  habit: Habit
  onEdit: (h: Habit) => void
}

export function HabitCard({ habit, onEdit }: HabitCardProps) {
  const { checkIn, isCheckedIn, deleteHabit } = useHabits()

  // Last 7 days grid
  const last7 = Array.from({ length: 7 }, (_, i) => {
    const date = format(subDays(new Date(), 6 - i), 'yyyy-MM-dd')
    const dayLabel = format(subDays(new Date(), 6 - i), 'EEE')
    const completed = isCheckedIn(habit, date)
    return { date, dayLabel, completed }
  })

  const todayChecked = isCheckedIn(habit)

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
            style={{ backgroundColor: `${habit.color}20` }}
          >
            {ICON_EMOJIS[habit.icon] ?? '📌'}
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{habit.name}</h3>
            {habit.description && (
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-0.5 line-clamp-1">
                {habit.description}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Streak */}
          {habit.currentStreak > 0 && (
            <span className="flex items-center gap-1 text-sm font-semibold text-orange-500">
              <Flame className="w-4 h-4" />
              {habit.currentStreak}
            </span>
          )}

          {/* Check-in button */}
          <button
            onClick={() => checkIn(habit.id)}
            className={cn(
              'px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border',
              todayChecked
                ? 'text-white border-transparent'
                : 'border-gray-200 dark:border-[#2e2e36] text-gray-600 dark:text-gray-400 hover:border-gray-300 dark:hover:border-gray-600'
            )}
            style={todayChecked ? { backgroundColor: habit.color, borderColor: habit.color } : {}}
          >
            {todayChecked ? '✓ Done' : 'Check in'}
          </button>

          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <button className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-[#222228] transition-colors">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Content
                className="z-50 min-w-[140px] bg-white dark:bg-[#1a1a1f] border border-gray-200 dark:border-[#2e2e36] rounded-xl shadow-lg p-1"
                sideOffset={4}
                align="end"
              >
                <DropdownMenu.Item
                  className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-[#222228] outline-none"
                  onSelect={() => onEdit(habit)}
                >
                  <Pencil className="w-3.5 h-3.5" /> Edit
                </DropdownMenu.Item>
                <DropdownMenu.Item
                  className="flex items-center gap-2 px-3 py-2 text-sm text-red-500 rounded-lg cursor-pointer hover:bg-red-50 dark:hover:bg-red-900/20 outline-none"
                  onSelect={() => deleteHabit(habit.id)}
                >
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        </div>
      </div>

      {/* 7-day grid */}
      <div className="flex items-center gap-2">
        <div className="flex gap-1.5 flex-1">
          {last7.map(({ date, dayLabel, completed }) => (
            <div key={date} className="flex flex-col items-center gap-1 flex-1">
              <span className="text-[10px] text-gray-400 dark:text-gray-600 font-medium">
                {dayLabel}
              </span>
              <button
                onClick={() => checkIn(habit.id, date)}
                className={cn(
                  'w-full aspect-square rounded-md transition-all max-w-[32px]',
                  completed
                    ? 'opacity-100'
                    : 'bg-gray-100 dark:bg-[#222228] hover:bg-gray-200 dark:hover:bg-[#2a2a32]'
                )}
                style={completed ? { backgroundColor: habit.color } : {}}
              />
            </div>
          ))}
        </div>

        <div className="text-right">
          <p className="text-xs text-gray-400 dark:text-gray-500">Best</p>
          <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
            {habit.longestStreak}d
          </p>
        </div>
      </div>
    </div>
  )
}
