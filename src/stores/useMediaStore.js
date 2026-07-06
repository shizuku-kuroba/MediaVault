import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { v4 as uuidv4 } from 'uuid'

export const useMediaStore = create(
  persist(
    (set, get) => ({
      items: [],
      
      // Actions
      addItem: (item) => set((state) => ({
        items: [{ ...item, id: uuidv4(), dateAdded: new Date().toISOString() }, ...state.items]
      })),
      
      updateItem: (id, updatedFields) => set((state) => ({
        items: state.items.map(item => 
          item.id === id ? { ...item, ...updatedFields } : item
        )
      })),
      
      removeItem: (id) => set((state) => ({
        items: state.items.filter(item => item.id !== id)
      })),
      
      // Selectors
      getItemsByType: (type) => get().items.filter(item => item.type === type),
      getFeaturedItems: () => get().items.filter(item => item.isFeatured),
      
      // Showcase specific
      showcaseLayout: 'wall', // 'wall' | 'room' | 'timeline'
      setShowcaseLayout: (layout) => set({ showcaseLayout: layout }),
      
      showcasePins: [], // user placed elements in showcase
      addPin: (pin) => set((state) => ({ showcasePins: [...state.showcasePins, { ...pin, id: uuidv4() }] })),
      removePin: (id) => set((state) => ({ showcasePins: state.showcasePins.filter(p => p.id !== id) }))
    }),
    {
      name: 'mediavault-storage',
    }
  )
)
