'use client'

import { useState } from 'react'
import { Goal } from '@/types'
import { useGoals } from '@/context/GoalsContext'
import { PageHeader } from '@/components/layout/PageHeader'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { GoalCard } from './GoalCard'
import { GoalModal } from './GoalModal'
import { Plus, Target } from 'lucide-react'

export function GoalsPage() {
  const { goals } = useGoals()
  const [modalOpen, setModalOpen] = useState(false)
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null)

  const openEdit = (g: Goal) => {
    setEditingGoal(g)
    setModalOpen(true)
  }

  const openNew = () => {
    setEditingGoal(null)
    setModalOpen(true)
  }

  const inProgress = goals.filter((g) => g.progress < 100)
  const completed = goals.filter((g) => g.progress >= 100)

  return (
    <div className="flex flex-col min-h-full">
      <PageHeader
        title="Goals"
        description={`${inProgress.length} in progress · ${completed.length} achieved`}
        actions={
          <Button onClick={openNew} size="sm">
            <Plus className="w-4 h-4" />
            New goal
          </Button>
        }
      />

      <div className="flex-1 px-8 py-6">
        {goals.length === 0 ? (
          <EmptyState
            icon={<Target className="w-6 h-6" />}
            title="No goals yet"
            description="Define what you want to achieve and track your progress over time."
            action={
              <Button onClick={openNew} size="sm">
                <Plus className="w-3.5 h-3.5" />
                Create your first goal
              </Button>
            }
          />
        ) : (
          <div className="space-y-8">
            {inProgress.length > 0 && (
              <div>
                <h2 className="text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider mb-4">
                  In Progress
                </h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {inProgress.map((goal) => (
                    <GoalCard key={goal.id} goal={goal} onEdit={openEdit} />
                  ))}
                </div>
              </div>
            )}
            {completed.length > 0 && (
              <div>
                <h2 className="text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider mb-4">
                  Achieved
                </h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 opacity-75">
                  {completed.map((goal) => (
                    <GoalCard key={goal.id} goal={goal} onEdit={openEdit} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <GoalModal open={modalOpen} onOpenChange={setModalOpen} goal={editingGoal} />
    </div>
  )
}
