import { create } from 'zustand'

type Ui = {
  /** Telefonda sol menü açık mı */
  menuOpen: boolean
  setMenuOpen: (open: boolean) => void
  /** Sıradaki ana rengin numarası */
  colorIndex: number
  setColorIndex: (index: number) => void
  /** Ekrandaki arka planın numarası */
  backgroundIndex: number
  setBackgroundIndex: (index: number) => void
  /** Dönen alanda en son bakılan kart */
  workIndex: number
  setWorkIndex: (index: number) => void
}

export const useUi = create<Ui>((set) => ({
  menuOpen: false,
  setMenuOpen: (menuOpen) => set({ menuOpen }),
  colorIndex: 0,
  setColorIndex: (colorIndex) => set({ colorIndex }),
  backgroundIndex: 0,
  setBackgroundIndex: (backgroundIndex) => set({ backgroundIndex }),
  workIndex: 0,
  setWorkIndex: (workIndex) => set({ workIndex }),
}))
