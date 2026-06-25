import { create } from 'zustand'

export const useStore = create((set) => ({
  // theme
  theme: 'dark', // 'dark' | 'light'
  toggleTheme: () => set((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' })),

  // navigation / dive
  phase: 'idle', // 'idle' | 'diving' | 'inside' | 'returning'
  activeSection: null, // 'prayer' | ...
  activeTopic: null, // prayer topic id

  enterSection: (section, topic = null) =>
    set({ activeSection: section, activeTopic: topic, phase: 'diving' }),
  setInside: () => set({ phase: 'inside' }),
  exit: () => set({ phase: 'returning' }),
  setIdle: () => set({ phase: 'idle', activeSection: null, activeTopic: null }),
}))

// dev aid: expose store for deterministic preview testing
if (typeof window !== 'undefined') window.__bs = useStore

