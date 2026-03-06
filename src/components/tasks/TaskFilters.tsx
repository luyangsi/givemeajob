'use client'

import { FilterState, Priority, TaskStatus } from '@/types'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { useProjects } from '@/context/ProjectsContext'
import { Search, SlidersHorizontal } from 'lucide-react'
import { cn } from '@/lib/utils'

interface TaskFiltersProps {
  filters: FilterState
  onChange: (filters: FilterState) => void
}

const PRIORITY_OPTS: { value: Priority | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
]

const STATUS_OPTS: { value: TaskStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All Status' },
  { value: 'todo', label: 'To Do' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'done', label: 'Done' },
]

export function TaskFilters({ filters, onChange }: TaskFiltersProps) {
  const { projects } = useProjects()

  const update = (partial: Partial<FilterState>) => onChange({ ...filters, ...partial })

  const filterBtn = (active: boolean) =>
    cn(
      'text-xs px-2.5 py-1 rounded-lg font-medium border transition-colors',
      active
        ? 'bg-brand-500 text-white border-brand-500'
        : 'bg-white dark:bg-[#1a1a1f] border-gray-200 dark:border-[#2e2e36] text-gray-600 dark:text-gray-400 hover:border-gray-300 dark:hover:border-gray-600'
    )

  return (
    <div className="flex items-center gap-3 flex-wrap">
      <Input
        placeholder="Search tasks..."
        value={filters.search}
        onChange={(e) => update({ search: e.target.value })}
        leftIcon={<Search className="w-3.5 h-3.5" />}
        className="w-52"
      />

      {/* Priority filter */}
      <div className="flex items-center gap-1">
        {PRIORITY_OPTS.map((opt) => (
          <button
            key={opt.value}
            className={filterBtn(filters.priority === opt.value)}
            onClick={() => update({ priority: opt.value })}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Status filter */}
      <div className="flex items-center gap-1">
        {STATUS_OPTS.map((opt) => (
          <button
            key={opt.value}
            className={filterBtn(filters.status === opt.value)}
            onClick={() => update({ status: opt.value })}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Project filter */}
      {projects.length > 0 && (
        <div className="flex items-center gap-1">
          <button
            className={filterBtn(filters.projectId === 'all')}
            onClick={() => update({ projectId: 'all' })}
          >
            All Projects
          </button>
          {projects.map((p) => (
            <button
              key={p.id}
              className={filterBtn(filters.projectId === p.id)}
              onClick={() => update({ projectId: p.id })}
            >
              <span
                className="inline-block w-1.5 h-1.5 rounded-full mr-1"
                style={{ backgroundColor: p.color }}
              />
              {p.name}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
