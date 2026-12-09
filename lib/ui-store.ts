import { create } from "zustand";

type UiState = {
  sheetOpen: boolean;
  commandOpen: boolean;
  playing: boolean;
  setSheetOpen: (open: boolean) => void;
  setCommandOpen: (open: boolean) => void;
  setPlaying: (playing: boolean) => void;
};

export const useUiStore = create<UiState>((set) => ({
  sheetOpen: false,
  commandOpen: false,
  playing: false,
  setSheetOpen: (sheetOpen) => set({ sheetOpen }),
  setCommandOpen: (commandOpen) => set({ commandOpen }),
  setPlaying: (playing) => set({ playing }),
}));