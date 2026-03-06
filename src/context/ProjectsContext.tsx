'use client'

import { createContext, useContext, useCallback, useMemo } from 'react'
import { Project } from '@/types'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { STORAGE_KEYS } from '@/lib/storage-keys'
import { generateId } from '@/lib/utils'
import { nowISO } from '@/lib/date-utils'
import { PROJECT_COLORS } from '@/lib/constants'

interface ProjectsContextValue {
  projects: Project[]
  addProject: (data: Omit<Project, 'id' | 'createdAt'>) => Project
  updateProject: (id: string, updates: Partial<Project>) => void
  deleteProject: (id: string) => void
  getProject: (id: string) => Project | undefined
}

const ProjectsContext = createContext<ProjectsContextValue | null>(null)

const SEED_PROJECTS: Project[] = [
  { id: 'proj_personal', name: 'Personal', color: PROJECT_COLORS[0], description: '', createdAt: nowISO() },
  { id: 'proj_work', name: 'Work', color: PROJECT_COLORS[7], description: '', createdAt: nowISO() },
  { id: 'proj_health', name: 'Health', color: PROJECT_COLORS[6], description: '', createdAt: nowISO() },
]

export function ProjectsProvider({ children }: { children: React.ReactNode }) {
  const [projects, setProjects] = useLocalStorage<Project[]>(
    STORAGE_KEYS.PROJECTS,
    SEED_PROJECTS
  )

  const addProject = useCallback(
    (data: Omit<Project, 'id' | 'createdAt'>): Project => {
      const project: Project = { ...data, id: generateId(), createdAt: nowISO() }
      setProjects((prev) => [...prev, project])
      return project
    },
    [setProjects]
  )

  const updateProject = useCallback(
    (id: string, updates: Partial<Project>) => {
      setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)))
    },
    [setProjects]
  )

  const deleteProject = useCallback(
    (id: string) => {
      setProjects((prev) => prev.filter((p) => p.id !== id))
    },
    [setProjects]
  )

  const getProject = useCallback(
    (id: string) => projects.find((p) => p.id === id),
    [projects]
  )

  return (
    <ProjectsContext.Provider value={{ projects, addProject, updateProject, deleteProject, getProject }}>
      {children}
    </ProjectsContext.Provider>
  )
}

export function useProjects() {
  const ctx = useContext(ProjectsContext)
  if (!ctx) throw new Error('useProjects must be used within ProjectsProvider')
  return ctx
}
