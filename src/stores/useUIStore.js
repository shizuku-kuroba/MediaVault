import { create } from 'zustand'

export const useUIStore = create((set) => ({
  isAddModalOpen: false,
  defaultAddType: 'book', // 'book' | 'music' | 'movie'
  
  openAddModal: (type = 'book') => set({ isAddModalOpen: true, defaultAddType: type }),
  closeAddModal: () => set({ isAddModalOpen: false }),
}))
