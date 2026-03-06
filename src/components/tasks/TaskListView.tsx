'use client'

import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { Task } from '@/types'
import { TaskListItem } from './TaskListItem'
import { useTasks } from '@/context/TasksContext'
import { GripVertical } from 'lucide-react'
import { EmptyState } from '@/components/ui/EmptyState'
import { CheckSquare } from 'lucide-react'

function SortableTaskItem({ task, onEdit }: { task: Task; onEdit: (t: Task) => void }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id,
  })
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }
  return (
    <div ref={setNodeRef} style={style}>
      <TaskListItem
        task={task}
        onEdit={onEdit}
        dragHandle={
          <button
            {...attributes}
            {...listeners}
            className="flex-shrink-0 cursor-grab active:cursor-grabbing text-gray-300 dark:text-gray-700 hover:text-gray-400 dark:hover:text-gray-500 opacity-0 group-hover:opacity-100 transition-all"
          >
            <GripVertical className="w-4 h-4" />
          </button>
        }
      />
    </div>
  )
}

interface TaskListViewProps {
  tasks: Task[]
  onEdit: (task: Task) => void
}

export function TaskListView({ tasks, onEdit }: TaskListViewProps) {
  const { reorderTasks } = useTasks()

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  const sorted = [...tasks].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const oldIndex = sorted.findIndex((t) => t.id === active.id)
    const newIndex = sorted.findIndex((t) => t.id === over.id)
    const newOrder = arrayMove(sorted, oldIndex, newIndex)
    reorderTasks(newOrder.map((t) => t.id))
  }

  if (tasks.length === 0) {
    return (
      <EmptyState
        icon={<CheckSquare className="w-6 h-6" />}
        title="No tasks found"
        description="Create a task or adjust your filters to see results"
      />
    )
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={sorted.map((t) => t.id)} strategy={verticalListSortingStrategy}>
        <div className="divide-y divide-gray-50 dark:divide-[#222228]">
          {sorted.map((task) => (
            <SortableTaskItem key={task.id} task={task} onEdit={onEdit} />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  )
}
