'use client'

import { useState } from 'react'
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragStartEvent,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from '@dnd-kit/core'
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { Task, TaskStatus } from '@/types'
import { useTasks } from '@/context/TasksContext'
import { PriorityBadge } from '@/components/ui/Badge'
import { formatDate, isOverdue } from '@/lib/date-utils'
import { Calendar, Plus, GripVertical } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'

const COLUMNS: { id: TaskStatus; title: string; color: string }[] = [
  { id: 'todo', title: 'To Do', color: 'bg-gray-400' },
  { id: 'in_progress', title: 'In Progress', color: 'bg-amber-400' },
  { id: 'done', title: 'Done', color: 'bg-emerald-400' },
]

function KanbanCard({ task, onEdit }: { task: Task; onEdit: (t: Task) => void }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id,
    data: { task, type: 'task' },
  })
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0 : 1,
  }
  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-white dark:bg-[#1a1a1f] border border-gray-100 dark:border-[#2e2e36] rounded-xl p-3.5 shadow-card group cursor-pointer hover:shadow-card-hover transition-shadow"
      onClick={() => onEdit(task)}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <p className="text-sm font-medium text-gray-800 dark:text-gray-200 leading-snug">
          {task.title}
        </p>
        <button
          {...attributes}
          {...listeners}
          onClick={(e) => e.stopPropagation()}
          className="flex-shrink-0 text-gray-300 dark:text-gray-700 hover:text-gray-500 cursor-grab active:cursor-grabbing opacity-0 group-hover:opacity-100 transition-all mt-0.5"
        >
          <GripVertical className="w-3.5 h-3.5" />
        </button>
      </div>
      <div className="flex items-center justify-between gap-2">
        <PriorityBadge priority={task.priority} />
        {task.dueDate && (
          <span
            className={cn(
              'flex items-center gap-1 text-xs',
              isOverdue(task.dueDate) && task.status !== 'done'
                ? 'text-red-500'
                : 'text-gray-400 dark:text-gray-500'
            )}
          >
            <Calendar className="w-3 h-3" />
            {formatDate(task.dueDate)}
          </span>
        )}
      </div>
      {task.subtasks.length > 0 && (
        <div className="mt-2 flex items-center gap-1">
          <div className="flex-1 h-1 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-brand-500 rounded-full transition-all"
              style={{
                width: `${Math.round(
                  (task.subtasks.filter((s) => s.completed).length / task.subtasks.length) * 100
                )}%`,
              }}
            />
          </div>
          <span className="text-[11px] text-gray-400">
            {task.subtasks.filter((s) => s.completed).length}/{task.subtasks.length}
          </span>
        </div>
      )}
    </div>
  )
}

function KanbanCardOverlay({ task }: { task: Task }) {
  return (
    <div className="bg-white dark:bg-[#1a1a1f] border border-brand-500/50 rounded-xl p-3.5 shadow-xl rotate-2 w-64">
      <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{task.title}</p>
      <div className="mt-2">
        <PriorityBadge priority={task.priority} />
      </div>
    </div>
  )
}

interface TaskKanbanViewProps {
  tasks: Task[]
  onEdit: (task: Task) => void
  onAddTask: (status: TaskStatus) => void
}

export function TaskKanbanView({ tasks, onEdit, onAddTask }: TaskKanbanViewProps) {
  const { updateTask, reorderTasks } = useTasks()
  const [activeTask, setActiveTask] = useState<Task | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  )

  const getColumnTasks = (status: TaskStatus) =>
    tasks.filter((t) => t.status === status).sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))

  const handleDragStart = (event: DragStartEvent) => {
    const task = tasks.find((t) => t.id === event.active.id)
    setActiveTask(task ?? null)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    setActiveTask(null)
    if (!over) return

    const activeTask = tasks.find((t) => t.id === active.id)
    if (!activeTask) return

    // Dropped on a column
    const isColumn = COLUMNS.some((c) => c.id === over.id)
    if (isColumn) {
      const newStatus = over.id as TaskStatus
      if (activeTask.status !== newStatus) {
        updateTask(activeTask.id, { status: newStatus })
      }
      return
    }

    // Dropped on another task
    const overTask = tasks.find((t) => t.id === over.id)
    if (!overTask) return

    if (activeTask.status !== overTask.status) {
      updateTask(activeTask.id, { status: overTask.status })
    }

    // Reorder within the column
    const colTasks = getColumnTasks(overTask.status)
    const oldIdx = colTasks.findIndex((t) => t.id === active.id)
    const newIdx = colTasks.findIndex((t) => t.id === over.id)
    if (oldIdx !== -1 && newIdx !== -1 && oldIdx !== newIdx) {
      const reordered = arrayMove(colTasks, oldIdx, newIdx)
      reorderTasks(reordered.map((t) => t.id))
    }
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-4 overflow-x-auto pb-4">
        {COLUMNS.map((col) => {
          const colTasks = getColumnTasks(col.id)
          return (
            <div
              key={col.id}
              id={col.id}
              className="flex-shrink-0 w-72 bg-surface-secondary dark:bg-surface-dark-secondary rounded-xl border border-gray-100 dark:border-[#2e2e36] flex flex-col max-h-[calc(100vh-200px)]"
            >
              {/* Column header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-[#2e2e36]">
                <div className="flex items-center gap-2">
                  <span className={cn('w-2 h-2 rounded-full', col.color)} />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {col.title}
                  </span>
                  <span className="text-xs text-gray-400 dark:text-gray-600 bg-gray-100 dark:bg-[#222228] rounded-md px-1.5 py-0.5">
                    {colTasks.length}
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="p-1"
                  onClick={() => onAddTask(col.id)}
                >
                  <Plus className="w-3.5 h-3.5" />
                </Button>
              </div>

              {/* Cards */}
              <div className="flex-1 overflow-y-auto p-3 space-y-2 min-h-[60px]">
                <SortableContext
                  items={colTasks.map((t) => t.id)}
                  strategy={verticalListSortingStrategy}
                >
                  {colTasks.length === 0 ? (
                    <p className="text-xs text-gray-400 dark:text-gray-600 text-center py-4">
                      No tasks
                    </p>
                  ) : (
                    colTasks.map((task) => (
                      <KanbanCard key={task.id} task={task} onEdit={onEdit} />
                    ))
                  )}
                </SortableContext>
              </div>
            </div>
          )
        })}
      </div>

      <DragOverlay>
        {activeTask && <KanbanCardOverlay task={activeTask} />}
      </DragOverlay>
    </DndContext>
  )
}
