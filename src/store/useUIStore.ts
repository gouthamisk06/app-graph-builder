import { create } from "zustand";

type UIState = {
  selectedAppId: string;
  selectedNodeId: string | null;
  activeInspectorTab: "config" | "runtime";

  setSelectedAppId: (id: string) => void;
  setSelectedNodeId: (id: string | null) => void;
  setActiveInspectorTab: (tab: "config" | "runtime") => void;
};

export const useUIStore = create<UIState>((set) => ({
  selectedAppId: "app-1",
  selectedNodeId: null,
  activeInspectorTab: "config",

  setSelectedAppId: (id) => set({ selectedAppId: id }),
  setSelectedNodeId: (id) => set({ selectedNodeId: id }),
  setActiveInspectorTab: (tab) => set({ activeInspectorTab: tab }),
}));
