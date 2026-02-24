import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
  id: string
  email: string
  name: string
  plan: 'starter' | 'pro' | 'team'
  credits: number
}

interface AuthState {
  isAuthenticated: boolean
  user: User | null
  isLoading: boolean
  login: (user: User) => void
  logout: () => void
  updateCredits: (credits: number) => void
  demoLogin: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,
      isLoading: false,
      login: (user) => set({ isAuthenticated: true, user }),
      logout: () => set({ isAuthenticated: false, user: null }),
      updateCredits: (credits) =>
        set((state) => ({
          user: state.user ? { ...state.user, credits } : null,
        })),
      demoLogin: () =>
        set({
          isAuthenticated: true,
          user: {
            id: 'demo',
            email: 'demo@assignly.com',
            name: 'Demo User',
            plan: 'pro',
            credits: 1000,
          },
        }),
    }),
    {
      name: 'auth-storage',
    }
  )
)

export interface Assignment {
  id: string
  title: string
  content: string
  level: 'high-school' | 'undergrad' | 'graduate'
  length: number
  style: 'APA' | 'MLA' | 'Chicago'
  tone: 'professor-like' | 'neutral' | 'accessible'
  keyPoints: string
  references: Reference[]
  createdAt: Date
  updatedAt: Date
  wordCount: number
  status: 'draft' | 'completed'
}

export interface Reference {
  id: string
  title: string
  author: string
  year: string
  source: string
  url?: string
  doi?: string
}

interface AssignmentState {
  assignments: Assignment[]
  currentAssignment: Assignment | null
  isGenerating: boolean
  addAssignment: (assignment: Assignment) => void
  updateAssignment: (id: string, updates: Partial<Assignment>) => void
  deleteAssignment: (id: string) => void
  setCurrentAssignment: (assignment: Assignment | null) => void
  setIsGenerating: (generating: boolean) => void
}

export const useAssignmentStore = create<AssignmentState>()(
  persist(
    (set) => ({
      assignments: [],
      currentAssignment: null,
      isGenerating: false,
      addAssignment: (assignment) =>
        set((state) => ({
          assignments: [...state.assignments, assignment],
        })),
      updateAssignment: (id, updates) =>
        set((state) => ({
          assignments: state.assignments.map((a) =>
            a.id === id ? { ...a, ...updates } : a
          ),
          currentAssignment:
            state.currentAssignment?.id === id
              ? { ...state.currentAssignment, ...updates }
              : state.currentAssignment,
        })),
      deleteAssignment: (id) =>
        set((state) => ({
          assignments: state.assignments.filter((a) => a.id !== id),
          currentAssignment:
            state.currentAssignment?.id === id ? null : state.currentAssignment,
        })),
      setCurrentAssignment: (assignment) =>
        set({ currentAssignment: assignment }),
      setIsGenerating: (generating) => set({ isGenerating: generating }),
    }),
    {
      name: 'assignment-storage',
    }
  )
)
