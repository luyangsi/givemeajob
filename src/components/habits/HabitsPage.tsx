'use client'

import { useState } from 'react'
import { Habit } from '@/types'
import { useHabits } from '@/context/HabitsContext'
import { PageHeader } from '@/components/layout/PageHeader'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { HabitCard } from './HabitCard'
import { HabitModal } from './HabitModal'
import { Plus, Repeat2 } from 'lucide-react'

export function HabitsPage() {
  const { habits } = useHabits()
  const [modalOpen, setModalOpen] = useState(false)
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null)

  const openEdit = (h: Habit) => {
    setEditingHabit(h)
    setModalOpen(true)
  }

  const openNew = () => {
    setEditingHabit(null)
    setModalOpen(true)
  }

  const checkedToday = habits.filter((h) => {
    const today = new Date().toISOString().split('T')[0]
    return h.logs.some((l) => l.date === today && l.completed)
  }).length

  return (
    <div className="flex flex-col min-h-full">
      <PageHeader
        title="Habits"
        description={`${checkedToday} of ${habits.length} completed today`}
        actions={
          <Button onClick={openNew} size="sm">
            <Plus className="w-4 h-4" />
            New habit
          </Button>
        }
      />

      <div className="flex-1 px-8 py-6">
        {habits.length === 0 ? (
          <EmptyState
            icon={<Repeat2 className="w-6 h-6" />}
            title="No habits yet"
            description="Start building positive habits. Track streaks and stay consistent."
            action={
              <Button onClick={openNew} size="sm">
                <Plus className="w-3.5 h-3.5" />
                Create your first habit
              </Button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {habits.map((habit) => (
              <HabitCard key={habit.id} habit={habit} onEdit={openEdit} />
            ))}
          </div>
        )}
      </div>

      <HabitModal open={modalOpen} onOpenChange={setModalOpen} habit={editingHabit} />
    </div>
  )
}
