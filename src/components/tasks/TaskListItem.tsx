'use client'

import { Task } from '@/types'
import { PriorityBadge, Badge } from '@/components/ui/Badge'
import { useTasks } from '@/context/TasksContext'
import { useProjects } from '@/context/ProjectsContext'
import { formatDate, isOverdue } from '@/lib/date-utils'
import { cn } from '@/lib/utils'
import { Calendar, MoreHorizontal, Pencil, Trash2, CheckSquare, Square } from 'lucide-react'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'

interface TaskListItemProps {
  task: Task
  onEdit?: (task: Task) => void
  compact?: boolean
  dragHandle?: React.ReactNode
}

export function TaskListItem({ task, onEdit, compact, dragHandle }: TaskListItemProps) {
  const { toggleTask, deleteTask } = useTasks()
  const { getProject } = useProjects()

  const project = task.projectId ? getProject(task.projectId) : null
  const overdue = isOverdue(task.dueDate)
  const isDone = task.status === 'done'

  return (
    <div
      className={cn(
        'flex items-center gap-3 px-4 py-3 group hover:bg-gray-50 dark:hover:bg-[#1e1e24] transition-colors rounded-lg',
        isDone && 'opacity-60'
      )}
    >
      {dragHandle}

      {/* Checkbox */}
      <button
        onClick={() => toggleTask(task.id)}
        className={cn(
          'flex-shrink-0 transition-colors',
          isDone ? 'text-brand-500' : 'text-gray-300 dark:text-gray-600 hover:text-brand-500'
        )}
      >
        {isDone ? <CheckSquare className="w-4 h-4" /> : <Square className="w-4 h-4" />}
      </button>

      {/* Title + meta */}
      <div className="flex-1 min-w-0">
        <p
          className={cn(
            'text-sm font-medium text-gray-800 dark:text-gray-200 truncate',
            isDone && 'line-through text-gray-400 dark:text-gray-500'
          )}
        >
          {task.title}
        </p>
        {!compact && (
          <div className="flex items-center gap-2 mt-0.5 flex-wrap">
            {task.dueDate && (
              <span
                className={cn(
                  'inline-flex items-center gap-1 text-xs',
                  overdue && !isDone
                    ? 'text-red-500'
                    : 'text-gray-400 dark:text-gray-500'
                )}
              >
                <Calendar className="w-3 h-3" />
                {formatDate(task.dueDate)}
              </span>
            )}
            {project && (
              <span
                className="inline-flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500"
              >
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ backgroundColor: project.color }}
                />
                {project.name}
              </span>
            )}
            {task.tags.slice(0, 2).map((tag) => (
              <Badge key={tag} className="text-[11px] px-1.5 py-0">
                {tag}
              </Badge>
            ))}
            {task.subtasks.length > 0 && (
              <span className="text-xs text-gray-400 dark:text-gray-500">
                {task.subtasks.filter((s) => s.completed).length}/{task.subtasks.length}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Priority */}
      {!compact && <PriorityBadge priority={task.priority} />}

      {/* Actions */}
      <DropdownMenu.Root>
        <DropdownMenu.Trigger asChild>
          <button className="opacity-0 group-hover:opacity-100 p-1 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-[#222228] transition-all">
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Portal>
          <DropdownMenu.Content
            className="z-50 min-w-[140px] bg-white dark:bg-[#1a1a1f] border border-gray-200 dark:border-[#2e2e36] rounded-xl shadow-lg p-1"
            sideOffset={4}
            align="end"
          >
            {onEdit && (
              <DropdownMenu.Item
                className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-[#222228] outline-none"
                onSelect={() => onEdit(task)}
              >
                <Pencil className="w-3.5 h-3.5" /> Edit
              </DropdownMenu.Item>
            )}
            <DropdownMenu.Item
              className="flex items-center gap-2 px-3 py-2 text-sm text-red-500 rounded-lg cursor-pointer hover:bg-red-50 dark:hover:bg-red-900/20 outline-none"
              onSelect={() => deleteTask(task.id)}
            >
              <Trash2 className="w-3.5 h-3.5" /> Delete
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
    </div>
  )
}
