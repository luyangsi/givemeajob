import { Task, Habit, DailyPoint, HabitSuccessPoint } from '@/types'
import { format, parseISO, subDays } from 'date-fns'

export function getDailyCompletionData(
  tasks: Task[],
  days: number = 7
): DailyPoint[] {
  const result: DailyPoint[] = []
  for (let i = days - 1; i >= 0; i--) {
    const date = format(subDays(new Date(), i), 'yyyy-MM-dd')
    const label = format(subDays(new Date(), i), 'EEE')
    const completed = tasks.filter(
      (t) => t.completedAt && t.completedAt.startsWith(date)
    ).length
    const created = tasks.filter((t) => t.createdAt.startsWith(date)).length
    result.push({ date: label, completed, created })
  }
  return result
}

export function getHabitSuccessData(
  habits: Habit[],
  days: number = 7
): HabitSuccessPoint[] {
  return habits.map((h) => {
    const recentLogs = h.logs.filter((l) => {
      const logDate = parseISO(l.date)
      const cutoff = subDays(new Date(), days)
      return logDate >= cutoff
    })
    const completed = recentLogs.filter((l) => l.completed).length
    const rate = recentLogs.length > 0 ? Math.round((completed / recentLogs.length) * 100) : 0
    return { name: h.name, rate, color: h.color }
  })
}

export function getWeeklyProductivityData(tasks: Task[]): DailyPoint[] {
  return getDailyCompletionData(tasks, 7)
}

export function getTaskCompletionRate(tasks: Task[]): number {
  if (tasks.length === 0) return 0
  const done = tasks.filter((t) => t.status === 'done').length
  return Math.round((done / tasks.length) * 100)
}

export function getHabitOverallRate(habits: Habit[], days: number = 7): number {
  if (habits.length === 0) return 0
  const rates = getHabitSuccessData(habits, days).map((h) => h.rate)
  return Math.round(rates.reduce((a, b) => a + b, 0) / rates.length)
}
