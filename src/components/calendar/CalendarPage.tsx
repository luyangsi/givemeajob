'use client'

import { useState } from 'react'
import { Task, TaskStatus } from '@/types'
import { useTasks } from '@/context/TasksContext'
import { useProjects } from '@/context/ProjectsContext'
import { PageHeader } from '@/components/layout/PageHeader'
import { Button } from '@/components/ui/Button'
import { TaskModal } from '@/components/tasks/TaskModal'
import { PRIORITY_COLORS } from '@/lib/constants'
import { cn } from '@/lib/utils'
import {
  format,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isToday,
  isSameDay,
  addWeeks,
  subWeeks,
  parseISO,
  isValid,
  addDays,
  subDays,
} from 'date-fns'
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react'

type CalendarView = 'week' | 'day'

export function CalendarPage() {
  const { tasks, updateTask } = useTasks()
  const { getProject } = useProjects()

  const [view, setView] = useState<CalendarView>('week')
  const [currentDate, setCurrentDate] = useState(new Date())
  const [modalOpen, setModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [defaultDueDate, setDefaultDueDate] = useState<string | null>(null)

  const openNewTask = (date?: Date) => {
    setEditingTask(null)
    setDefaultDueDate(date ? format(date, 'yyyy-MM-dd') : null)
    setModalOpen(true)
  }

  const openEditTask = (task: Task) => {
    setEditingTask(task)
    setModalOpen(true)
  }

  const weekStart = startOfWeek(currentDate, { weekStartsOn: 1 })
  const weekEnd = endOfWeek(currentDate, { weekStartsOn: 1 })
  const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd })

  const navigate = (dir: 1 | -1) => {
    if (view === 'week') {
      setCurrentDate((d) => (dir === 1 ? addWeeks(d, 1) : subWeeks(d, 1)))
    } else {
      setCurrentDate((d) => (dir === 1 ? addDays(d, 1) : subDays(d, 1)))
    }
  }

  const getTasksForDay = (day: Date) =>
    tasks.filter((t) => {
      if (!t.dueDate) return false
      const d = parseISO(t.dueDate)
      return isValid(d) && isSameDay(d, day)
    })

  const displayDays = view === 'week' ? weekDays : [currentDate]

  const periodLabel =
    view === 'week'
      ? `${format(weekStart, 'MMM d')} – ${format(weekEnd, 'MMM d, yyyy')}`
      : format(currentDate, 'EEEE, MMMM d, yyyy')

  return (
    <div className="flex flex-col min-h-full">
      <PageHeader
        title="Calendar"
        description={periodLabel}
        actions={
          <>
            {/* View toggle */}
            <div className="flex items-center gap-1 bg-gray-100 dark:bg-[#222228] rounded-lg p-0.5">
              <button
                onClick={() => setView('week')}
                className={cn(
                  'px-3 py-1 rounded-md text-xs font-medium transition-colors',
                  view === 'week'
                    ? 'bg-white dark:bg-[#1a1a1f] text-gray-800 dark:text-gray-200 shadow-sm'
                    : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
                )}
              >
                Week
              </button>
              <button
                onClick={() => setView('day')}
                className={cn(
                  'px-3 py-1 rounded-md text-xs font-medium transition-colors',
                  view === 'day'
                    ? 'bg-white dark:bg-[#1a1a1f] text-gray-800 dark:text-gray-200 shadow-sm'
                    : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
                )}
              >
                Day
              </button>
            </div>

            {/* Navigation */}
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setCurrentDate(new Date())}>
                Today
              </Button>
              <Button variant="ghost" size="sm" onClick={() => navigate(1)}>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>

            <Button size="sm" onClick={() => openNewTask()}>
              <Plus className="w-4 h-4" />
              New task
            </Button>
          </>
        }
      />

      <div className="flex-1 px-8 py-6 overflow-x-auto">
        <div className={cn('grid gap-4 min-w-0', view === 'week' ? 'grid-cols-7' : 'grid-cols-1 max-w-2xl mx-auto')}>
          {displayDays.map((day) => {
            const dayTasks = getTasksForDay(day)
            const isCurrentDay = isToday(day)

            return (
              <div key={day.toISOString()} className="flex flex-col">
                {/* Day header */}
                <div
                  className={cn(
                    'flex flex-col items-center mb-3 pb-2 border-b cursor-pointer',
                    isCurrentDay
                      ? 'border-brand-500'
                      : 'border-gray-100 dark:border-[#2e2e36]'
                  )}
                  onClick={() => openNewTask(day)}
                >
                  <span className="text-xs font-medium text-gray-400 dark:text-gray-600 uppercase tracking-wider">
                    {format(day, 'EEE')}
                  </span>
                  <span
                    className={cn(
                      'text-lg font-semibold mt-0.5 w-8 h-8 flex items-center justify-center rounded-full',
                      isCurrentDay
                        ? 'bg-brand-500 text-white'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-[#222228]'
                    )}
                  >
                    {format(day, 'd')}
                  </span>
                </div>

                {/* Tasks */}
                <div className="space-y-1.5 min-h-[120px]">
                  {dayTasks.map((task) => {
                    const project = task.projectId ? getProject(task.projectId) : null
                    const priorityColor = PRIORITY_COLORS[task.priority]
                    return (
                      <button
                        key={task.id}
                        onClick={() => openEditTask(task)}
                        className={cn(
                          'w-full text-left px-2.5 py-2 rounded-lg border-l-2 bg-gray-50 dark:bg-[#1e1e24] hover:bg-gray-100 dark:hover:bg-[#222228] transition-colors group',
                          task.status === 'done' && 'opacity-50'
                        )}
                        style={{
                          borderLeftColor: project?.color ?? '#6366f1',
                        }}
                      >
                        <p
                          className={cn(
                            'text-xs font-medium text-gray-700 dark:text-gray-300 leading-snug truncate',
                            task.status === 'done' && 'line-through text-gray-400'
                          )}
                        >
                          {task.title}
                        </p>
                        <span
                          className={cn(
                            'inline-flex items-center gap-1 text-[10px] mt-0.5',
                            priorityColor.text
                          )}
                        >
                          <span className={cn('w-1.5 h-1.5 rounded-full', priorityColor.dot)} />
                          {task.priority}
                        </span>
                      </button>
                    )
                  })}

                  {/* Click to add */}
                  <button
                    onClick={() => openNewTask(day)}
                    className="w-full py-2 text-xs text-gray-300 dark:text-gray-700 hover:text-gray-400 dark:hover:text-gray-500 hover:bg-gray-50 dark:hover:bg-[#1e1e24] rounded-lg transition-colors flex items-center justify-center gap-1 opacity-0 hover:opacity-100"
                  >
                    <Plus className="w-3 h-3" />
                    Add
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <TaskModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        task={editingTask}
        defaultDueDate={defaultDueDate}
      />
    </div>
  )
}
