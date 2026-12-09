"use client";

import { create } from "zustand";
import type { EventEra } from "./schema";

export type Anchor = {
  /** document Y of this moment */
  top: number;
  /** astronomical year */
  year: number;
  era: EventEra | "hero";
  id?: string;
};

type ChronicleState = {
  year: number;
  era: EventEra | "hero";
  progress: number;
  anchors: Anchor[];
  dossierId: string | null;
  commandOpen: boolean;
  setLive: (year: number, era: EventEra | "hero", progress: number) => void;
  setAnchors: (anchors: Anchor[]) => void;
  openDossier: (id: string | null) => void;
  setCommandOpen: (open: boolean) => void;
};

export const useChronicle = create<ChronicleState>((set) => ({
  year: -7_000_000,
  era: "hero",
  progress: 0,
  anchors: [],
  dossierId: null,
  commandOpen: false,
  setLive: (year, era, progress) => set({ year, era, progress }),
  setAnchors: (anchors) => set({ anchors }),
  openDossier: (dossierId) => set({ dossierId }),
  setCommandOpen: (commandOpen) => set({ commandOpen }),
}));
