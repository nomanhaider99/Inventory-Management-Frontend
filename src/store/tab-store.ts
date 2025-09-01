import { create } from "zustand";

interface TabStore {
    currentTab: string,
    changeCurrentTab: (tabname: string) => void
}

export const useTabStore = create<TabStore>((set) => ({
    currentTab: 'inventory',
    changeCurrentTab: (tabname: string) => set({ currentTab: tabname })
}));