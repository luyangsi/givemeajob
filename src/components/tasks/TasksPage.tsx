'use client'

import { useState } from 'react'
import { Task, TaskStatus, FilterState } from '@/types'
import { PageHeader } from '@/components/layout/PageHeader'
import { Button } from '@/components/ui/Button'
import { TaskFilters } from './TaskFilters'
import { TaskListView } from './TaskListView'
import { TaskKanbanView } from './TaskKanbanView'
import { TaskModal } from './TaskModal'
import { useTasks } from '@/context/TasksContext'
import { useSettings } from '@/context/SettingsContext'
import { LayoutList, LayoutDashboard, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'

const DEFAULT_FILTERS: FilterState = {
  priority: 'all',
  status: 'all',
  projectId: 'all',
  tags: [],
  search: '',
}

export function TasksPage() {
  const { tasks, filterTasks } = useTasks()
  const { settings } = useSettings()

  const [view, setView] = useState<'list' | 'kanban'>(settings.defaultView)
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [defaultStatus, setDefaultStatus] = useState<TaskStatus>('todo')

  const filteredTasks = filterTasks(filters)
  const completedCount = tasks.filter((t) => t.status === 'done').length

  const openNewTask = (status: TaskStatus = 'todo') => {
    setEditingTask(null)
    setDefaultStatus(status)
    setModalOpen(true)
  }

  const openEditTask = (task: Task) => {
    setEditingTask(task)
    setModalOpen(true)
  }

  return (
    <div className="flex flex-col min-h-full">
      <PageHeader
        title="Tasks"
        description={`${tasks.length} tasks · ${completedCount} completed`}
        actions={
          <>
            <div className="flex items-center gap-1 bg-gray-100 dark:bg-[#222228] rounded-lg p-0.5">
              <button
                onClick={() => setView('list')}
                className={cn(
                  'p-1.5 rounded-md transition-colors',
                  view === 'list'
                    ? 'bg-white dark:bg-[#1a1a1f] text-gray-800 dark:text-gray-200 shadow-sm'
                    : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
                )}
              >
                <LayoutList className="w-4 h-4" />
              </button>
              <button
                onClick={() => setView('kanban')}
                className={cn(
                  'p-1.5 rounded-md transition-colors',
                  view === 'kanban'
                    ? 'bg-white dark:bg-[#1a1a1f] text-gray-800 dark:text-gray-200 shadow-sm'
                    : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
                )}
              >
                <LayoutDashboard className="w-4 h-4" />
              </button>
            </div>
            <Button onClick={() => openNewTask()} size="sm">
              <Plus className="w-4 h-4" />
              New task
            </Button>
          </>
        }
      />

      <div className="flex-1 px-8 py-5">
        <div className="mb-4">
          <TaskFilters filters={filters} onChange={setFilters} />
        </div>

        {view === 'list' ? (
          <div className="bg-white dark:bg-[#1a1a1f] border border-gray-100 dark:border-[#2e2e36] rounded-xl shadow-card overflow-hidden">
            <TaskListView tasks={filteredTasks} onEdit={openEditTask} />
          </div>
        ) : (
          <TaskKanbanView tasks={filteredTasks} onEdit={openEditTask} onAddTask={openNewTask} />
        )}
      </div>

      <TaskModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        task={editingTask}
        defaultStatus={defaultStatus}
      />
    </div>
  )
}
