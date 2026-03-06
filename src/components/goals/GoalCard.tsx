'use client'

import { Goal } from '@/types'
import { useGoals } from '@/context/GoalsContext'
import { useTasks } from '@/context/TasksContext'
import { Progress } from '@/components/ui/Progress'
import { formatDate } from '@/lib/date-utils'
import { cn } from '@/lib/utils'
import { Calendar, MoreHorizontal, Pencil, Trash2, CheckSquare, Square } from 'lucide-react'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'

interface GoalCardProps {
  goal: Goal
  onEdit: (g: Goal) => void
}

export function GoalCard({ goal, onEdit }: GoalCardProps) {
  const { deleteGoal } = useGoals()
  const { tasks, toggleTask } = useTasks()

  const linkedTasks = tasks.filter((t) => goal.linkedTaskIds.includes(t.id))
  const completedLinked = linkedTasks.filter((t) => t.status === 'done').length

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-start gap-3">
          <div
            className="w-3 h-3 rounded-full mt-1.5 flex-shrink-0"
            style={{ backgroundColor: goal.color }}
          />
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{goal.title}</h3>
            {goal.description && (
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-0.5 line-clamp-2">
                {goal.description}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          {goal.targetDate && (
            <span className="flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500">
              <Calendar className="w-3 h-3" />
              {formatDate(goal.targetDate)}
            </span>
          )}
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
                  onSelect={() => onEdit(goal)}
                >
                  <Pencil className="w-3.5 h-3.5" /> Edit
                </DropdownMenu.Item>
                <DropdownMenu.Item
                  className="flex items-center gap-2 px-3 py-2 text-sm text-red-500 rounded-lg cursor-pointer hover:bg-red-50 dark:hover:bg-red-900/20 outline-none"
                  onSelect={() => deleteGoal(goal.id)}
                >
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-4">
        <Progress
          value={goal.progress}
          showValue
          indicatorClassName=""
          className="h-2"
        />
        <div
          className="h-2 rounded-full -mt-2 transition-all"
          style={{ width: `${goal.progress}%`, backgroundColor: goal.color }}
        />
      </div>

      {/* Linked tasks */}
      {linkedTasks.length > 0 && (
        <div>
          <p className="text-xs font-medium text-gray-500 dark:text-gray-500 mb-2">
            Tasks ({completedLinked}/{linkedTasks.length})
          </p>
          <div className="space-y-1.5">
            {linkedTasks.slice(0, 4).map((task) => (
              <div key={task.id} className="flex items-center gap-2">
                <button
                  onClick={() => toggleTask(task.id)}
                  className={cn(
                    'flex-shrink-0 transition-colors',
                    task.status === 'done'
                      ? 'text-brand-500'
                      : 'text-gray-300 dark:text-gray-600 hover:text-brand-500'
                  )}
                >
                  {task.status === 'done' ? (
                    <CheckSquare className="w-3.5 h-3.5" />
                  ) : (
                    <Square className="w-3.5 h-3.5" />
                  )}
                </button>
                <span
                  className={cn(
                    'text-xs text-gray-700 dark:text-gray-300 truncate',
                    task.status === 'done' && 'line-through text-gray-400 dark:text-gray-600'
                  )}
                >
                  {task.title}
                </span>
              </div>
            ))}
            {linkedTasks.length > 4 && (
              <p className="text-xs text-gray-400 dark:text-gray-600 pl-5">
                +{linkedTasks.length - 4} more
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
