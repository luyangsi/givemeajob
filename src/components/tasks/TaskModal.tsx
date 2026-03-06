'use client'

import { useState, useEffect } from 'react'
import { Task, Priority, TaskStatus, Subtask } from '@/types'
import { Dialog } from '@/components/ui/Dialog'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { Select } from '@/components/ui/Select'
import { DatePicker } from '@/components/ui/DatePicker'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { useTasks } from '@/context/TasksContext'
import { useProjects } from '@/context/ProjectsContext'
import { generateId } from '@/lib/utils'
import { nowISO } from '@/lib/date-utils'
import { Plus, X, GripVertical, CheckSquare, Square } from 'lucide-react'

interface TaskModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  task?: Task | null
  defaultDueDate?: string | null
  defaultStatus?: TaskStatus
}

const PRIORITY_OPTIONS = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
]

const STATUS_OPTIONS = [
  { value: 'todo', label: 'To Do' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'done', label: 'Done' },
]

export function TaskModal({ open, onOpenChange, task, defaultDueDate, defaultStatus }: TaskModalProps) {
  const { addTask, updateTask } = useTasks()
  const { projects } = useProjects()

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')
  const [status, setStatus] = useState<TaskStatus>('todo')
  const [dueDate, setDueDate] = useState<string | null>(null)
  const [projectId, setProjectId] = useState<string>('none')
  const [goalId, setGoalId] = useState<string>('')
  const [tags, setTags] = useState<string[]>([])
  const [tagInput, setTagInput] = useState('')
  const [subtasks, setSubtasks] = useState<Subtask[]>([])
  const [subtaskInput, setSubtaskInput] = useState('')

  useEffect(() => {
    if (task) {
      setTitle(task.title)
      setDescription(task.description)
      setPriority(task.priority)
      setStatus(task.status)
      setDueDate(task.dueDate)
      setProjectId(task.projectId ?? 'none')
      setGoalId(task.goalId ?? '')
      setTags(task.tags)
      setSubtasks(task.subtasks)
    } else {
      setTitle('')
      setDescription('')
      setPriority('medium')
      setStatus(defaultStatus ?? 'todo')
      setDueDate(defaultDueDate ?? null)
      setProjectId('')
      setGoalId('')
      setTags([])
      setSubtasks([])
    }
    setTagInput('')
    setSubtaskInput('')
  }, [task, open, defaultDueDate, defaultStatus])

  const handleAddTag = () => {
    const trimmed = tagInput.trim()
    if (trimmed && !tags.includes(trimmed)) {
      setTags((prev) => [...prev, trimmed])
    }
    setTagInput('')
  }

  const handleTagKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      handleAddTag()
    }
  }

  const handleAddSubtask = () => {
    const trimmed = subtaskInput.trim()
    if (!trimmed) return
    setSubtasks((prev) => [
      ...prev,
      { id: generateId(), title: trimmed, completed: false, createdAt: nowISO() },
    ])
    setSubtaskInput('')
  }

  const handleSubtaskKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleAddSubtask()
    }
  }

  const toggleSubtask = (id: string) => {
    setSubtasks((prev) =>
      prev.map((s) => (s.id === id ? { ...s, completed: !s.completed } : s))
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return

    const data = {
      title: title.trim(),
      description,
      priority,
      status,
      dueDate,
      projectId: projectId === 'none' ? null : projectId,
      goalId: goalId || null,
      tags,
      subtasks,
      completedAt: status === 'done' ? nowISO() : null,
    }

    if (task) {
      updateTask(task.id, data)
    } else {
      addTask(data)
    }
    onOpenChange(false)
  }

  const projectOptions = [
    { value: 'none', label: 'No project' },
    ...projects.map((p) => ({ value: p.id, label: p.name })),
  ]

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title={task ? 'Edit Task' : 'New Task'}
      className="max-w-xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          autoFocus
          required
          className="text-base font-medium"
        />

        <Textarea
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
        />

        <div className="grid grid-cols-2 gap-3">
          <Select
            label="Priority"
            value={priority}
            onValueChange={(v) => setPriority(v as Priority)}
            options={PRIORITY_OPTIONS}
          />
          <Select
            label="Status"
            value={status}
            onValueChange={(v) => setStatus(v as TaskStatus)}
            options={STATUS_OPTIONS}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <DatePicker label="Due date" value={dueDate} onChange={setDueDate} />
          <Select
            label="Project"
            value={projectId}
            onValueChange={setProjectId}
            options={projectOptions}
          />
        </div>

        {/* Tags */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
            Tags
          </label>
          <div className="flex flex-wrap gap-1.5 mb-2">
            {tags.map((tag) => (
              <Badge key={tag} className="pr-1.5">
                {tag}
                <button
                  type="button"
                  onClick={() => setTags((prev) => prev.filter((t) => t !== tag))}
                  className="ml-0.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              placeholder="Add tag..."
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleTagKeyDown}
            />
            <Button type="button" variant="secondary" size="sm" onClick={handleAddTag}>
              Add
            </Button>
          </div>
        </div>

        {/* Subtasks */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
            Subtasks
          </label>
          {subtasks.length > 0 && (
            <div className="space-y-1.5 mb-2">
              {subtasks.map((subtask) => (
                <div key={subtask.id} className="flex items-center gap-2 group">
                  <button
                    type="button"
                    onClick={() => toggleSubtask(subtask.id)}
                    className="text-gray-400 hover:text-brand-500 transition-colors"
                  >
                    {subtask.completed ? (
                      <CheckSquare className="w-4 h-4 text-brand-500" />
                    ) : (
                      <Square className="w-4 h-4" />
                    )}
                  </button>
                  <span className={`flex-1 text-sm ${subtask.completed ? 'line-through text-gray-400' : 'text-gray-700 dark:text-gray-300'}`}>
                    {subtask.title}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSubtasks((prev) => prev.filter((s) => s.id !== subtask.id))}
                    className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition-all"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
          <div className="flex gap-2">
            <Input
              placeholder="Add subtask..."
              value={subtaskInput}
              onChange={(e) => setSubtaskInput(e.target.value)}
              onKeyDown={handleSubtaskKeyDown}
            />
            <Button type="button" variant="secondary" size="sm" onClick={handleAddSubtask}>
              <Plus className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t border-gray-100 dark:border-[#2e2e36]">
          <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="submit">{task ? 'Save changes' : 'Create task'}</Button>
        </div>
      </form>
    </Dialog>
  )
}
