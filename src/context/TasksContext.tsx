'use client'

import { createContext, useContext, useCallback, useMemo } from 'react'
import { Task, TaskStatus, FilterState } from '@/types'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { STORAGE_KEYS } from '@/lib/storage-keys'
import { generateId } from '@/lib/utils'
import { nowISO, todayISO, isToday, parseISO, isBefore, startOfDay, addDays, format } from '@/lib/date-utils'

interface TasksContextValue {
  tasks: Task[]
  addTask: (data: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'completedAt' | 'sortOrder'>) => Task
  updateTask: (id: string, updates: Partial<Task>) => void
  deleteTask: (id: string) => void
  toggleTask: (id: string) => void
  reorderTasks: (orderedIds: string[]) => void
  getTask: (id: string) => Task | undefined
  todaysTasks: Task[]
  overdueTasks: Task[]
  upcomingTasks: Task[]
  filterTasks: (filters: FilterState) => Task[]
}

const TasksContext = createContext<TasksContextValue | null>(null)

export function TasksProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useLocalStorage<Task[]>(STORAGE_KEYS.TASKS, [])

  const addTask = useCallback(
    (data: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'completedAt' | 'sortOrder'>): Task => {
      const maxOrder = tasks.reduce((m, t) => Math.max(m, t.sortOrder ?? 0), 0)
      const task: Task = {
        ...data,
        id: generateId(),
        sortOrder: maxOrder + 1,
        createdAt: nowISO(),
        updatedAt: nowISO(),
        completedAt: null,
      }
      setTasks((prev) => [...prev, task])
      return task
    },
    [tasks, setTasks]
  )

  const updateTask = useCallback(
    (id: string, updates: Partial<Task>) => {
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? { ...t, ...updates, updatedAt: nowISO() } : t))
      )
    },
    [setTasks]
  )

  const deleteTask = useCallback(
    (id: string) => {
      setTasks((prev) => prev.filter((t) => t.id !== id))
    },
    [setTasks]
  )

  const toggleTask = useCallback(
    (id: string) => {
      setTasks((prev) =>
        prev.map((t) => {
          if (t.id !== id) return t
          const done = t.status !== 'done'
          return {
            ...t,
            status: done ? 'done' : 'todo',
            completedAt: done ? nowISO() : null,
            updatedAt: nowISO(),
          }
        })
      )
    },
    [setTasks]
  )

  const reorderTasks = useCallback(
    (orderedIds: string[]) => {
      setTasks((prev) => {
        const orderMap = new Map(orderedIds.map((id, i) => [id, i]))
        return prev.map((t) => ({
          ...t,
          sortOrder: orderMap.has(t.id) ? orderMap.get(t.id)! : t.sortOrder,
        }))
      })
    },
    [setTasks]
  )

  const getTask = useCallback((id: string) => tasks.find((t) => t.id === id), [tasks])

  const todaysTasks = useMemo(
    () =>
      tasks.filter(
        (t) => t.dueDate && isToday(parseISO(t.dueDate)) && t.status !== 'done'
      ),
    [tasks]
  )

  const overdueTasks = useMemo(
    () =>
      tasks.filter(
        (t) =>
          t.dueDate &&
          isBefore(parseISO(t.dueDate), startOfDay(new Date())) &&
          !isToday(parseISO(t.dueDate)) &&
          t.status !== 'done'
      ),
    [tasks]
  )

  const upcomingTasks = useMemo(() => {
    const sevenDaysLater = addDays(new Date(), 7)
    return tasks
      .filter(
        (t) =>
          t.dueDate &&
          t.status !== 'done' &&
          !isBefore(parseISO(t.dueDate), startOfDay(new Date()))
      )
      .sort((a, b) => {
        if (!a.dueDate || !b.dueDate) return 0
        return parseISO(a.dueDate).getTime() - parseISO(b.dueDate).getTime()
      })
      .slice(0, 10)
  }, [tasks])

  const filterTasks = useCallback(
    (filters: FilterState): Task[] => {
      return tasks.filter((t) => {
        if (filters.priority !== 'all' && t.priority !== filters.priority) return false
        if (filters.status !== 'all' && t.status !== filters.status) return false
        if (filters.projectId !== 'all' && t.projectId !== filters.projectId) return false
        if (filters.tags.length > 0 && !filters.tags.every((tag) => t.tags.includes(tag))) return false
        if (filters.search && !t.title.toLowerCase().includes(filters.search.toLowerCase())) return false
        return true
      })
    },
    [tasks]
  )

  return (
    <TasksContext.Provider
      value={{
        tasks,
        addTask,
        updateTask,
        deleteTask,
        toggleTask,
        reorderTasks,
        getTask,
        todaysTasks,
        overdueTasks,
        upcomingTasks,
        filterTasks,
      }}
    >
      {children}
    </TasksContext.Provider>
  )
}

export function useTasks() {
  const ctx = useContext(TasksContext)
  if (!ctx) throw new Error('useTasks must be used within TasksProvider')
  return ctx
}
