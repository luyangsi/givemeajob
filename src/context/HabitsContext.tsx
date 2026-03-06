'use client'

import { createContext, useContext, useCallback } from 'react'
import { Habit, HabitLog } from '@/types'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { STORAGE_KEYS } from '@/lib/storage-keys'
import { generateId } from '@/lib/utils'
import { todayISO, nowISO, format, subDays } from '@/lib/date-utils'

interface HabitsContextValue {
  habits: Habit[]
  addHabit: (data: Omit<Habit, 'id' | 'logs' | 'currentStreak' | 'longestStreak' | 'createdAt'>) => void
  updateHabit: (id: string, updates: Partial<Habit>) => void
  deleteHabit: (id: string) => void
  checkIn: (id: string, date?: string) => void
  isCheckedIn: (habit: Habit, date?: string) => boolean
}

const HabitsContext = createContext<HabitsContextValue | null>(null)

function calculateStreaks(logs: HabitLog[]): { current: number; longest: number } {
  const today = todayISO()
  const completedDates = new Set(logs.filter((l) => l.completed).map((l) => l.date))

  let current = 0
  const checkDate = completedDates.has(today) ? 0 : 1

  for (let i = checkDate; i < 365; i++) {
    const date = format(subDays(new Date(), i), 'yyyy-MM-dd')
    if (completedDates.has(date)) {
      current++
    } else if (i > checkDate) {
      break
    }
  }

  // Longest streak
  const sortedDates = Array.from(completedDates).sort()
  let longest = 0
  let streak = 0
  let prev: string | null = null

  for (const date of sortedDates) {
    if (prev) {
      const prevDate = new Date(prev)
      const curDate = new Date(date)
      const diff = Math.round((curDate.getTime() - prevDate.getTime()) / 86400000)
      if (diff === 1) {
        streak++
      } else {
        longest = Math.max(longest, streak)
        streak = 1
      }
    } else {
      streak = 1
    }
    prev = date
  }
  longest = Math.max(longest, streak)

  return { current, longest }
}

export function HabitsProvider({ children }: { children: React.ReactNode }) {
  const [habits, setHabits] = useLocalStorage<Habit[]>(STORAGE_KEYS.HABITS, [])

  const addHabit = useCallback(
    (data: Omit<Habit, 'id' | 'logs' | 'currentStreak' | 'longestStreak' | 'createdAt'>) => {
      const habit: Habit = {
        ...data,
        id: generateId(),
        logs: [],
        currentStreak: 0,
        longestStreak: 0,
        createdAt: nowISO(),
      }
      setHabits((prev) => [...prev, habit])
    },
    [setHabits]
  )

  const updateHabit = useCallback(
    (id: string, updates: Partial<Habit>) => {
      setHabits((prev) => prev.map((h) => (h.id === id ? { ...h, ...updates } : h)))
    },
    [setHabits]
  )

  const deleteHabit = useCallback(
    (id: string) => {
      setHabits((prev) => prev.filter((h) => h.id !== id))
    },
    [setHabits]
  )

  const checkIn = useCallback(
    (id: string, date?: string) => {
      const target = date ?? todayISO()
      setHabits((prev) =>
        prev.map((h) => {
          if (h.id !== id) return h
          const existingLog = h.logs.find((l) => l.date === target)
          let newLogs: HabitLog[]
          if (existingLog) {
            newLogs = h.logs.map((l) =>
              l.date === target ? { ...l, completed: !l.completed } : l
            )
          } else {
            newLogs = [...h.logs, { date: target, completed: true }]
          }
          const { current, longest } = calculateStreaks(newLogs)
          return { ...h, logs: newLogs, currentStreak: current, longestStreak: longest }
        })
      )
    },
    [setHabits]
  )

  const isCheckedIn = useCallback(
    (habit: Habit, date?: string): boolean => {
      const target = date ?? todayISO()
      const log = habit.logs.find((l) => l.date === target)
      return log?.completed ?? false
    },
    []
  )

  return (
    <HabitsContext.Provider value={{ habits, addHabit, updateHabit, deleteHabit, checkIn, isCheckedIn }}>
      {children}
    </HabitsContext.Provider>
  )
}

export function useHabits() {
  const ctx = useContext(HabitsContext)
  if (!ctx) throw new Error('useHabits must be used within HabitsProvider')
  return ctx
}
