'use client'

import { useState } from 'react'
import { useTasks } from '@/context/TasksContext'
import { useHabits } from '@/context/HabitsContext'
import { useTheme } from '@/context/ThemeContext'
import { PageHeader } from '@/components/layout/PageHeader'
import { StatCard } from '@/components/dashboard/StatCard'
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import { getDailyCompletionData, getHabitSuccessData, getTaskCompletionRate, getHabitOverallRate } from '@/lib/analytics-utils'
import { subDays, format } from 'date-fns'
import { CheckSquare, Repeat2, TrendingUp, BarChart3 } from 'lucide-react'

type Period = 7 | 30 | 90

function ChartCard({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <div className="card">
      <div className="px-5 py-4 border-b border-gray-100 dark:border-[#2e2e36]">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{title}</h3>
        {description && <p className="text-xs text-gray-500 dark:text-gray-500 mt-0.5">{description}</p>}
      </div>
      <div className="p-5">{children}</div>
    </div>
  )
}

import { cn as cnUtil } from '@/lib/utils'
import { TrendingUp as TrendIcon, CheckSquare as CheckIcon, Repeat2 as RepeatIcon, BarChart3 as BarIcon } from 'lucide-react'

export function AnalyticsPage() {
  const { tasks } = useTasks()
  const { habits } = useHabits()
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === 'dark'

  const [period, setPeriod] = useState<Period>(7)

  const lineData = getDailyCompletionData(tasks, period)
  const barData = getDailyCompletionData(tasks, 7)
  const pieData = getHabitSuccessData(habits, period)
  const completionRate = getTaskCompletionRate(tasks)
  const habitRate = getHabitOverallRate(habits, period)

  const completedCount = tasks.filter((t) => t.status === 'done').length
  const totalTasks = tasks.length

  const gridColor = isDark ? '#2e2e36' : '#f3f4f6'
  const tickColor = isDark ? '#6b7280' : '#9ca3af'
  const tooltipStyle = {
    backgroundColor: isDark ? '#1a1a1f' : '#ffffff',
    border: `1px solid ${isDark ? '#2e2e36' : '#e5e7eb'}`,
    borderRadius: '10px',
    fontSize: '12px',
    color: isDark ? '#e5e7eb' : '#374151',
  }

  const PERIOD_LABELS: Record<Period, string> = { 7: '7 days', 30: '30 days', 90: '90 days' }

  return (
    <div className="flex flex-col min-h-full">
      <PageHeader
        title="Analytics"
        description="Understand your productivity patterns"
        actions={
          <div className="flex items-center gap-1 bg-gray-100 dark:bg-[#222228] rounded-lg p-0.5">
            {([7, 30, 90] as Period[]).map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={cnUtil(
                  'px-3 py-1 rounded-md text-xs font-medium transition-colors',
                  period === p
                    ? 'bg-white dark:bg-[#1a1a1f] text-gray-800 dark:text-gray-200 shadow-sm'
                    : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
                )}
              >
                {PERIOD_LABELS[p]}
              </button>
            ))}
          </div>
        }
      />

      <div className="flex-1 px-8 py-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          <StatCard
            title="Total Tasks"
            value={totalTasks}
            subtitle={`${completedCount} completed`}
            icon={<CheckIcon className="w-5 h-5" />}
            color="bg-brand-500/10 text-brand-600 dark:text-brand-400"
          />
          <StatCard
            title="Completion Rate"
            value={`${completionRate}%`}
            subtitle="All time"
            icon={<TrendIcon className="w-5 h-5" />}
            color="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
          />
          <StatCard
            title="Active Habits"
            value={habits.length}
            subtitle={`${habitRate}% avg success`}
            icon={<RepeatIcon className="w-5 h-5" />}
            color="bg-purple-500/10 text-purple-600 dark:text-purple-400"
          />
          <StatCard
            title="Tracked Days"
            value={period}
            subtitle="Current period"
            icon={<BarIcon className="w-5 h-5" />}
            color="bg-amber-500/10 text-amber-600 dark:text-amber-400"
          />
        </div>

        {/* Charts grid */}
        <div className="grid grid-cols-2 gap-6">
          {/* Line chart: task completion over time */}
          <ChartCard title="Task Completion Trend" description={`Tasks completed per day (last ${period} days)`}>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 10, fill: tickColor }}
                  axisLine={false}
                  tickLine={false}
                  interval={period > 7 ? Math.floor(period / 7) : 0}
                />
                <YAxis tick={{ fontSize: 10, fill: tickColor }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Line type="monotone" dataKey="completed" name="Completed" stroke="#6366f1" strokeWidth={2} dot={{ r: 3, fill: '#6366f1' }} activeDot={{ r: 5 }} />
                <Line type="monotone" dataKey="created" name="Created" stroke={isDark ? '#374151' : '#d1d5db'} strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Bar chart: weekly overview */}
          <ChartCard title="Weekly Productivity" description="Last 7 days breakdown">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={barData} barGap={2} barSize={12}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis dataKey="date" tick={{ fontSize: 10, fill: tickColor }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: tickColor }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend iconType="circle" iconSize={7} wrapperStyle={{ fontSize: '11px' }} />
                <Bar dataKey="created" name="Created" fill={isDark ? '#374151' : '#e5e7eb'} radius={[3, 3, 0, 0]} />
                <Bar dataKey="completed" name="Completed" fill="#6366f1" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Habit success pie chart */}
        {pieData.length > 0 && (
          <ChartCard title="Habit Success Rate" description={`Completion rate per habit (last ${period} days)`}>
            <div className="flex items-center gap-8">
              <ResponsiveContainer width={200} height={200}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="rate"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(value: number) => [`${value}%`, 'Success Rate']}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex-1 space-y-3">
                {pieData.map((h) => (
                  <div key={h.name} className="flex items-center gap-3">
                    <span
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: h.color }}
                    />
                    <span className="flex-1 text-sm text-gray-700 dark:text-gray-300 truncate">{h.name}</span>
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">{h.rate}%</span>
                    <div className="w-24 h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${h.rate}%`, backgroundColor: h.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ChartCard>
        )}
      </div>
    </div>
  )
}
