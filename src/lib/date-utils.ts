import {
  format,
  formatDistanceToNow,
  isToday,
  isTomorrow,
  isYesterday,
  isPast,
  isBefore,
  isAfter,
  parseISO,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  addDays,
  subDays,
  addWeeks,
  subWeeks,
  startOfDay,
  endOfDay,
  differenceInDays,
  isValid,
} from 'date-fns'

export {
  format,
  formatDistanceToNow,
  isToday,
  isTomorrow,
  isYesterday,
  isPast,
  isBefore,
  isAfter,
  parseISO,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  addDays,
  subDays,
  addWeeks,
  subWeeks,
  startOfDay,
  endOfDay,
  differenceInDays,
  isValid,
}

export function todayISO(): string {
  return format(new Date(), 'yyyy-MM-dd')
}

export function nowISO(): string {
  return new Date().toISOString()
}

export function formatDate(dateStr: string): string {
  if (!dateStr) return ''
  const d = parseISO(dateStr)
  if (isToday(d)) return 'Today'
  if (isTomorrow(d)) return 'Tomorrow'
  if (isYesterday(d)) return 'Yesterday'
  return format(d, 'MMM d, yyyy')
}

export function formatShortDate(dateStr: string): string {
  if (!dateStr) return ''
  return format(parseISO(dateStr), 'MMM d')
}

export function isOverdue(dateStr: string | null): boolean {
  if (!dateStr) return false
  const d = parseISO(dateStr)
  return isBefore(d, startOfDay(new Date())) && !isToday(d)
}

export function isDueSoon(dateStr: string | null): boolean {
  if (!dateStr) return false
  const d = parseISO(dateStr)
  const threeDaysLater = addDays(new Date(), 3)
  return (isToday(d) || isAfter(d, new Date())) && isBefore(d, threeDaysLater)
}

export function getWeekDays(date: Date, weekStartsOn: 0 | 1 = 1): Date[] {
  const start = startOfWeek(date, { weekStartsOn })
  const end = endOfWeek(date, { weekStartsOn })
  return eachDayOfInterval({ start, end })
}

export function getLast7Days(): string[] {
  const days: string[] = []
  for (let i = 6; i >= 0; i--) {
    days.push(format(subDays(new Date(), i), 'yyyy-MM-dd'))
  }
  return days
}

export function getLast30Days(): string[] {
  const days: string[] = []
  for (let i = 29; i >= 0; i--) {
    days.push(format(subDays(new Date(), i), 'yyyy-MM-dd'))
  }
  return days
}

export function getLast90Days(): string[] {
  const days: string[] = []
  for (let i = 89; i >= 0; i--) {
    days.push(format(subDays(new Date(), i), 'yyyy-MM-dd'))
  }
  return days
}
