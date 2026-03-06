'use client'

import { useState } from 'react'
import { useTasks } from '@/context/TasksContext'
import { TaskListItem } from '@/components/tasks/TaskListItem'
import { TaskModal } from '@/components/tasks/TaskModal'
import { Task } from '@/types'
import { EmptyState } from '@/components/ui/EmptyState'
import { Button } from '@/components/ui/Button'
import { CheckSquare, Plus } from 'lucide-react'
import { Progress } from '@/components/ui/Progress'
import { todayISO } from '@/lib/date-utils'

export function TodaysTasks() {
  const { todaysTasks, tasks } = useTasks()
  const [modalOpen, setModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)

  const todayAll = tasks.filter((t) => t.dueDate && t.dueDate === todayISO())
  const completedToday = todayAll.filter((t) => t.status === 'done').length
  const progressPct = todayAll.length > 0 ? Math.round((completedToday / todayAll.length) * 100) : 0

  const openEdit = (task: Task) => {
    setEditingTask(task)
    setModalOpen(true)
  }

  return (
    <div className="card">
      <div className="px-5 py-4 flex items-center justify-between border-b border-gray-100 dark:border-[#2e2e36]">
        <div>
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white">Today&apos;s Tasks</h2>
          <p className="text-xs text-gray-500 dark:text-gray-500 mt-0.5">
            {completedToday} of {todayAll.length} completed
          </p>
        </div>
        <Button size="sm" variant="ghost" onClick={() => { setEditingTask(null); setModalOpen(true) }}>
          <Plus className="w-3.5 h-3.5" />
        </Button>
      </div>

      {todayAll.length > 0 && (
        <div className="px-5 py-3 border-b border-gray-50 dark:border-[#222228]">
          <Progress value={progressPct} showValue />
        </div>
      )}

      <div className="py-1">
        {todayAll.length === 0 ? (
          <EmptyState
            icon={<CheckSquare className="w-5 h-5" />}
            title="No tasks due today"
            description="Great! Or add a task with today's due date."
            action={
              <Button size="sm" variant="secondary" onClick={() => { setEditingTask(null); setModalOpen(true) }}>
                Add task
              </Button>
            }
          />
        ) : (
          todayAll.map((task) => (
            <TaskListItem key={task.id} task={task} onEdit={openEdit} compact />
          ))
        )}
      </div>

      <TaskModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        task={editingTask}
        defaultDueDate={todayISO()}
      />
    </div>
  )
}
