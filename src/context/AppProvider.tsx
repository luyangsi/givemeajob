'use client'

import { ThemeProvider } from './ThemeContext'
import { SettingsProvider } from './SettingsContext'
import { ProjectsProvider } from './ProjectsContext'
import { TasksProvider } from './TasksContext'
import { HabitsProvider } from './HabitsContext'
import { GoalsProvider } from './GoalsContext'

export function AppProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <SettingsProvider>
        <ProjectsProvider>
          <TasksProvider>
            <HabitsProvider>
              <GoalsProvider>{children}</GoalsProvider>
            </HabitsProvider>
          </TasksProvider>
        </ProjectsProvider>
      </SettingsProvider>
    </ThemeProvider>
  )
}
