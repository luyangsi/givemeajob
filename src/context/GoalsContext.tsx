'use client'

import { createContext, useContext, useCallback } from 'react'
import { Goal } from '@/types'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { STORAGE_KEYS } from '@/lib/storage-keys'
import { generateId } from '@/lib/utils'
import { nowISO } from '@/lib/date-utils'

interface GoalsContextValue {
  goals: Goal[]
  addGoal: (data: Omit<Goal, 'id' | 'createdAt' | 'updatedAt'>) => Goal
  updateGoal: (id: string, updates: Partial<Goal>) => void
  deleteGoal: (id: string) => void
  getGoal: (id: string) => Goal | undefined
}

const GoalsContext = createContext<GoalsContextValue | null>(null)

export function GoalsProvider({ children }: { children: React.ReactNode }) {
  const [goals, setGoals] = useLocalStorage<Goal[]>(STORAGE_KEYS.GOALS, [])

  const addGoal = useCallback(
    (data: Omit<Goal, 'id' | 'createdAt' | 'updatedAt'>): Goal => {
      const goal: Goal = { ...data, id: generateId(), createdAt: nowISO(), updatedAt: nowISO() }
      setGoals((prev) => [...prev, goal])
      return goal
    },
    [setGoals]
  )

  const updateGoal = useCallback(
    (id: string, updates: Partial<Goal>) => {
      setGoals((prev) =>
        prev.map((g) => (g.id === id ? { ...g, ...updates, updatedAt: nowISO() } : g))
      )
    },
    [setGoals]
  )

  const deleteGoal = useCallback(
    (id: string) => {
      setGoals((prev) => prev.filter((g) => g.id !== id))
    },
    [setGoals]
  )

  const getGoal = useCallback((id: string) => goals.find((g) => g.id === id), [goals])

  return (
    <GoalsContext.Provider value={{ goals, addGoal, updateGoal, deleteGoal, getGoal }}>
      {children}
    </GoalsContext.Provider>
  )
}

export function useGoals() {
  const ctx = useContext(GoalsContext)
  if (!ctx) throw new Error('useGoals must be used within GoalsProvider')
  return ctx
}
