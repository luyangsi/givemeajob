'use client'

import { useTasks } from '@/context/TasksContext'
import { EmptyState } from '@/components/ui/EmptyState'
import { PriorityBadge } from '@/components/ui/Badge'
import { formatDate, isOverdue } from '@/lib/date-utils'
import { cn } from '@/lib/utils'
import { Calendar, AlertCircle } from 'lucide-react'

export function UpcomingDeadlines() {
  const { upcomingTasks, overdueTasks } = useTasks()

  const displayTasks = [
    ...overdueTasks.slice(0, 3),
    ...upcomingTasks.filter((t) => !overdueTasks.find((o) => o.id === t.id)).slice(0, 5),
  ].slice(0, 6)

  return (
    <div className="card">
      <div className="px-5 py-4 border-b border-gray-100 dark:border-[#2e2e36]">
        <h2 className="text-sm font-semibold text-gray-900 dark:text-white">Upcoming Deadlines</h2>
        {overdueTasks.length > 0 && (
          <p className="text-xs text-red-500 mt-0.5 flex items-center gap-1">
            <AlertCircle className="w-3 h-3" />
            {overdueTasks.length} overdue
          </p>
        )}
      </div>
      <div className="py-2">
        {displayTasks.length === 0 ? (
          <EmptyState
            icon={<Calendar className="w-5 h-5" />}
            title="No upcoming deadlines"
            description="Tasks with due dates will appear here."
          />
        ) : (
          displayTasks.map((task) => {
            const overdue = isOverdue(task.dueDate)
            return (
              <div
                key={task.id}
                className="flex items-center gap-3 px-5 py-2.5 hover:bg-gray-50 dark:hover:bg-[#1e1e24] transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-200 truncate">
                    {task.title}
                  </p>
                  {task.dueDate && (
                    <span
                      className={cn(
                        'flex items-center gap-1 text-xs mt-0.5',
                        overdue ? 'text-red-500' : 'text-gray-400 dark:text-gray-500'
                      )}
                    >
                      <Calendar className="w-3 h-3" />
                      {formatDate(task.dueDate)}
                      {overdue && ' · Overdue'}
                    </span>
                  )}
                </div>
                <PriorityBadge priority={task.priority} />
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
