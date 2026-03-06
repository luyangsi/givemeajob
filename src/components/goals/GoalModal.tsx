'use client'

import { useState, useEffect } from 'react'
import { Goal } from '@/types'
import { Dialog } from '@/components/ui/Dialog'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { DatePicker } from '@/components/ui/DatePicker'
import { Button } from '@/components/ui/Button'
import { useGoals } from '@/context/GoalsContext'
import { useTasks } from '@/context/TasksContext'
import { GOAL_COLORS } from '@/lib/constants'
import { cn } from '@/lib/utils'
import { CheckSquare, Square } from 'lucide-react'

interface GoalModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  goal?: Goal | null
}

export function GoalModal({ open, onOpenChange, goal }: GoalModalProps) {
  const { addGoal, updateGoal } = useGoals()
  const { tasks } = useTasks()

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [targetDate, setTargetDate] = useState<string | null>(null)
  const [progress, setProgress] = useState(0)
  const [color, setColor] = useState(GOAL_COLORS[0])
  const [linkedTaskIds, setLinkedTaskIds] = useState<string[]>([])

  useEffect(() => {
    if (goal) {
      setTitle(goal.title)
      setDescription(goal.description)
      setTargetDate(goal.targetDate)
      setProgress(goal.progress)
      setColor(goal.color)
      setLinkedTaskIds(goal.linkedTaskIds)
    } else {
      setTitle('')
      setDescription('')
      setTargetDate(null)
      setProgress(0)
      setColor(GOAL_COLORS[0])
      setLinkedTaskIds([])
    }
  }, [goal, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    const data = {
      title: title.trim(),
      description,
      targetDate,
      progress,
      color,
      linkedTaskIds,
    }
    if (goal) {
      updateGoal(goal.id, data)
    } else {
      addGoal(data)
    }
    onOpenChange(false)
  }

  const toggleTask = (taskId: string) => {
    setLinkedTaskIds((prev) =>
      prev.includes(taskId) ? prev.filter((id) => id !== taskId) : [...prev, taskId]
    )
  }

  const pendingTasks = tasks.filter((t) => t.status !== 'done')

  return (
    <Dialog open={open} onOpenChange={onOpenChange} title={goal ? 'Edit Goal' : 'New Goal'} className="max-w-xl">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          placeholder="Goal title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          autoFocus
          required
        />
        <Textarea
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
        />

        <div className="grid grid-cols-2 gap-3">
          <DatePicker label="Target date" value={targetDate} onChange={setTargetDate} />
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
              Progress: {progress}%
            </label>
            <input
              type="range"
              min={0}
              max={100}
              value={progress}
              onChange={(e) => setProgress(Number(e.target.value))}
              className="w-full accent-brand-500"
            />
          </div>
        </div>

        {/* Color picker */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Color</label>
          <div className="flex gap-2 flex-wrap">
            {GOAL_COLORS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                className={cn(
                  'w-7 h-7 rounded-full transition-all',
                  color === c && 'ring-2 ring-offset-2 ring-offset-white dark:ring-offset-[#1a1a1f] ring-gray-400'
                )}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </div>

        {/* Link tasks */}
        {pendingTasks.length > 0 && (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Linked tasks
            </label>
            <div className="max-h-36 overflow-y-auto space-y-1.5 border border-gray-200 dark:border-[#2e2e36] rounded-lg p-2">
              {pendingTasks.map((task) => (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => toggleTask(task.id)}
                  className="flex items-center gap-2 w-full text-left py-1 px-2 rounded-lg hover:bg-gray-50 dark:hover:bg-[#222228] transition-colors"
                >
                  {linkedTaskIds.includes(task.id) ? (
                    <CheckSquare className="w-4 h-4 text-brand-500 flex-shrink-0" />
                  ) : (
                    <Square className="w-4 h-4 text-gray-300 dark:text-gray-700 flex-shrink-0" />
                  )}
                  <span className="text-sm text-gray-700 dark:text-gray-300 truncate">{task.title}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-end gap-2 pt-2 border-t border-gray-100 dark:border-[#2e2e36]">
          <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="submit">{goal ? 'Save changes' : 'Create goal'}</Button>
        </div>
      </form>
    </Dialog>
  )
}
