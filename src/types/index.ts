// ─── Enums / Literals ────────────────────────────────────────────────────────

export type Priority = 'low' | 'medium' | 'high'
export type TaskStatus = 'todo' | 'in_progress' | 'done'
export type HabitFrequency = 'daily' | 'weekdays' | 'weekends'
export type Theme = 'light' | 'dark' | 'system'

// ─── Core Entities ────────────────────────────────────────────────────────────

export interface Subtask {
  id: string
  title: string
  completed: boolean
  createdAt: string
}

export interface Task {
  id: string
  title: string
  description: string
  priority: Priority
  status: TaskStatus
  dueDate: string | null
  tags: string[]
  projectId: string | null
  goalId: string | null
  subtasks: Subtask[]
  sortOrder: number
  createdAt: string
  updatedAt: string
  completedAt: string | null
}

export interface Project {
  id: string
  name: string
  color: string
  description: string
  createdAt: string
}

export interface HabitLog {
  date: string // YYYY-MM-DD
  completed: boolean
}

export interface Habit {
  id: string
  name: string
  description: string
  frequency: HabitFrequency
  color: string
  icon: string
  logs: HabitLog[]
  currentStreak: number
  longestStreak: number
  createdAt: string
}

export interface Goal {
  id: string
  title: string
  description: string
  targetDate: string | null
  progress: number // 0–100
  linkedTaskIds: string[]
  color: string
  createdAt: string
  updatedAt: string
}

export interface UserProfile {
  name: string
  email: string
  avatarInitials: string
}

export interface NotificationPreferences {
  dueDateReminders: boolean
  habitReminders: boolean
  weeklyReport: boolean
}

export interface AppSettings {
  profile: UserProfile
  theme: Theme
  notifications: NotificationPreferences
  defaultView: 'list' | 'kanban'
  weekStartsOn: 0 | 1
}

// ─── Derived / UI Types ───────────────────────────────────────────────────────

export interface DailyPoint {
  date: string
  completed: number
  created: number
}

export interface HabitSuccessPoint {
  name: string
  rate: number
  color: string
}

export interface FilterState {
  priority: Priority | 'all'
  status: TaskStatus | 'all'
  projectId: string | 'all'
  tags: string[]
  search: string
}
