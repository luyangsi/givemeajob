'use client'

import { useState, useEffect } from 'react'
import { Habit, HabitFrequency } from '@/types'
import { Dialog } from '@/components/ui/Dialog'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { useHabits } from '@/context/HabitsContext'
import { HABIT_COLORS, HABIT_ICONS } from '@/lib/constants'
import { cn } from '@/lib/utils'

interface HabitModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  habit?: Habit | null
}

const FREQ_OPTIONS = [
  { value: 'daily', label: 'Every day' },
  { value: 'weekdays', label: 'Weekdays only' },
  { value: 'weekends', label: 'Weekends only' },
]

// Simple icon resolver using text emojis for reliability
const ICON_EMOJIS: Record<string, string> = {
  Zap: '⚡', Heart: '❤️', BookOpen: '📖', Dumbbell: '💪', Coffee: '☕',
  Music: '🎵', Moon: '🌙', Sun: '☀️', Droplets: '💧', Apple: '🍎',
  Bike: '🚴', Pencil: '✏️', Smile: '😊', Star: '⭐', Target: '🎯',
}

export function HabitModal({ open, onOpenChange, habit }: HabitModalProps) {
  const { addHabit, updateHabit } = useHabits()

  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [frequency, setFrequency] = useState<HabitFrequency>('daily')
  const [color, setColor] = useState(HABIT_COLORS[0])
  const [icon, setIcon] = useState(HABIT_ICONS[0])

  useEffect(() => {
    if (habit) {
      setName(habit.name)
      setDescription(habit.description)
      setFrequency(habit.frequency)
      setColor(habit.color)
      setIcon(habit.icon)
    } else {
      setName('')
      setDescription('')
      setFrequency('daily')
      setColor(HABIT_COLORS[0])
      setIcon(HABIT_ICONS[0])
    }
  }, [habit, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    const data = { name: name.trim(), description, frequency, color, icon }
    if (habit) {
      updateHabit(habit.id, data)
    } else {
      addHabit(data)
    }
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange} title={habit ? 'Edit Habit' : 'New Habit'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          placeholder="Habit name (e.g. Drink 8 glasses of water)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoFocus
          required
        />
        <Textarea
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
        />
        <Select
          label="Frequency"
          value={frequency}
          onValueChange={(v) => setFrequency(v as HabitFrequency)}
          options={FREQ_OPTIONS}
        />

        {/* Color picker */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Color
          </label>
          <div className="flex gap-2 flex-wrap">
            {HABIT_COLORS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                className={cn(
                  'w-7 h-7 rounded-full transition-all',
                  color === c && 'ring-2 ring-offset-2 ring-offset-white dark:ring-offset-[#1a1a1f] ring-gray-400'
                )}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </div>

        {/* Icon picker */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Icon
          </label>
          <div className="flex gap-2 flex-wrap">
            {HABIT_ICONS.map((i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIcon(i)}
                className={cn(
                  'w-8 h-8 rounded-lg text-base flex items-center justify-center transition-all',
                  icon === i
                    ? 'bg-brand-500/10 ring-2 ring-brand-500'
                    : 'bg-gray-100 dark:bg-[#222228] hover:bg-gray-200 dark:hover:bg-[#2a2a32]'
                )}
              >
                {ICON_EMOJIS[i] ?? i[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t border-gray-100 dark:border-[#2e2e36]">
          <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="submit">{habit ? 'Save changes' : 'Create habit'}</Button>
        </div>
      </form>
    </Dialog>
  )
}
