'use client'

import { useTasks } from '@/context/TasksContext'
import { useHabits } from '@/context/HabitsContext'
import { useGoals } from '@/context/GoalsContext'
import { StatCard } from './StatCard'
import { TodaysTasks } from './TodaysTasks'
import { WeeklyChart } from './WeeklyChart'
import { HabitSummary } from './HabitSummary'
import { UpcomingDeadlines } from './UpcomingDeadlines'
import { PageHeader } from '@/components/layout/PageHeader'
import { CheckSquare, Repeat2, Target, TrendingUp } from 'lucide-react'
import { format } from 'date-fns'
import { isToday, parseISO } from '@/lib/date-utils'
import { useSettings } from '@/context/SettingsContext'

export function DashboardPage() {
  const { tasks, todaysTasks } = useTasks()
  const { habits } = useHabits()
  const { goals } = useGoals()
  const { settings } = useSettings()

  const today = format(new Date(), 'EEEE, MMMM d')
  const completedThisWeek = tasks.filter((t) => {
    if (!t.completedAt) return false
    const d = new Date(t.completedAt)
    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)
    return d >= weekAgo
  }).length

  const activeHabitsCount = habits.length
  const goalsInProgress = goals.filter((g) => g.progress < 100).length

  return (
    <div className="flex flex-col min-h-full">
      <PageHeader
        title={`Good morning, ${settings.profile.name.split(' ')[0]} 👋`}
        description={today}
      />

      <div className="flex-1 px-8 py-6 space-y-6">
        {/* Stats row */}
        <div className="grid grid-cols-4 gap-4">
          <StatCard
            title="Due Today"
            value={todaysTasks.length}
            subtitle={`${tasks.filter(t => t.status === 'done' && t.dueDate && isToday(parseISO(t.dueDate))).length} completed`}
            icon={<CheckSquare className="w-5 h-5" />}
            color="bg-brand-500/10 text-brand-600 dark:text-brand-400"
          />
          <StatCard
            title="Completed"
            value={completedThisWeek}
            subtitle="This week"
            icon={<TrendingUp className="w-5 h-5" />}
            color="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
          />
          <StatCard
            title="Active Habits"
            value={activeHabitsCount}
            subtitle="Being tracked"
            icon={<Repeat2 className="w-5 h-5" />}
            color="bg-purple-500/10 text-purple-600 dark:text-purple-400"
          />
          <StatCard
            title="Goals"
            value={goalsInProgress}
            subtitle="In progress"
            icon={<Target className="w-5 h-5" />}
            color="bg-amber-500/10 text-amber-600 dark:text-amber-400"
          />
        </div>

        {/* Main grid: 2/3 left + 1/3 right */}
        <div className="grid grid-cols-3 gap-6">
          {/* Left: 2/3 */}
          <div className="col-span-2 space-y-6">
            <TodaysTasks />
            <WeeklyChart />
          </div>

          {/* Right: 1/3 */}
          <div className="space-y-6">
            <HabitSummary />
            <UpcomingDeadlines />
          </div>
        </div>
      </div>
    </div>
  )
}
