'use client'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { useTasks } from '@/context/TasksContext'
import { getDailyCompletionData } from '@/lib/analytics-utils'
import { useTheme } from '@/context/ThemeContext'

export function WeeklyChart() {
  const { tasks } = useTasks()
  const { resolvedTheme } = useTheme()
  const data = getDailyCompletionData(tasks, 7)
  const isDark = resolvedTheme === 'dark'

  return (
    <div className="card">
      <div className="px-5 py-4 border-b border-gray-100 dark:border-[#2e2e36]">
        <h2 className="text-sm font-semibold text-gray-900 dark:text-white">Weekly Activity</h2>
        <p className="text-xs text-gray-500 dark:text-gray-500 mt-0.5">Tasks created vs completed</p>
      </div>
      <div className="p-5">
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={data} barGap={2} barSize={10}>
            <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#2e2e36' : '#f3f4f6'} />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 11, fill: isDark ? '#6b7280' : '#9ca3af' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: isDark ? '#6b7280' : '#9ca3af' }}
              axisLine={false}
              tickLine={false}
              allowDecimals={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: isDark ? '#1a1a1f' : '#ffffff',
                border: `1px solid ${isDark ? '#2e2e36' : '#e5e7eb'}`,
                borderRadius: '10px',
                fontSize: '12px',
                color: isDark ? '#e5e7eb' : '#374151',
              }}
            />
            <Legend iconType="circle" iconSize={7} wrapperStyle={{ fontSize: '11px' }} />
            <Bar dataKey="created" name="Created" fill={isDark ? '#374151' : '#e5e7eb'} radius={[3, 3, 0, 0]} />
            <Bar dataKey="completed" name="Completed" fill="#6366f1" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
