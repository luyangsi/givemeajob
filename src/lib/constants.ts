export const PRIORITY_COLORS = {
  low: {
    bg: 'bg-emerald-100 dark:bg-emerald-900/30',
    text: 'text-emerald-700 dark:text-emerald-400',
    dot: 'bg-emerald-500',
    border: 'border-emerald-200 dark:border-emerald-800',
  },
  medium: {
    bg: 'bg-amber-100 dark:bg-amber-900/30',
    text: 'text-amber-700 dark:text-amber-400',
    dot: 'bg-amber-500',
    border: 'border-amber-200 dark:border-amber-800',
  },
  high: {
    bg: 'bg-red-100 dark:bg-red-900/30',
    text: 'text-red-700 dark:text-red-400',
    dot: 'bg-red-500',
    border: 'border-red-200 dark:border-red-800',
  },
} as const

export const STATUS_LABELS = {
  todo: 'To Do',
  in_progress: 'In Progress',
  done: 'Done',
} as const

export const HABIT_COLORS = [
  '#6366f1', '#8b5cf6', '#ec4899', '#ef4444',
  '#f97316', '#eab308', '#10b981', '#14b8a6',
  '#06b6d4', '#3b82f6',
]

export const HABIT_ICONS = [
  'Zap', 'Heart', 'BookOpen', 'Dumbbell', 'Coffee',
  'Music', 'Moon', 'Sun', 'Droplets', 'Apple',
  'Bike', 'Pencil', 'Smile', 'Star', 'Target',
]

export const GOAL_COLORS = [
  '#6366f1', '#8b5cf6', '#ec4899', '#ef4444',
  '#f97316', '#10b981', '#14b8a6', '#3b82f6',
]

export const PROJECT_COLORS = [
  '#6366f1', '#8b5cf6', '#ec4899', '#ef4444',
  '#f97316', '#eab308', '#10b981', '#3b82f6',
]

export const DEFAULT_SETTINGS = {
  profile: { name: 'User', email: 'user@example.com', avatarInitials: 'U' },
  theme: 'system' as const,
  notifications: { dueDateReminders: true, habitReminders: true, weeklyReport: false },
  defaultView: 'list' as const,
  weekStartsOn: 1 as const,
}
