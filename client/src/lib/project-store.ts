import { create } from "zustand";
import type { Project, Room, FlooringSettings, FlooringTexture, FlooringType, WoodSubType, TileSubType, CarpetSubType } from "@shared/schema";

interface AppState {
  // Mode
  mode: "visualizer" | "contractor";
  setMode: (mode: "visualizer" | "contractor") => void;

  // Flow state (for guided selection)
  selectedType: FlooringType | null;
  setSelectedType: (type: FlooringType | null) => void;
  
  selectedWoodSubType: WoodSubType | null;
  setSelectedWoodSubType: (subType: WoodSubType | null) => void;
  
  selectedTileSubType: TileSubType | null;
  setSelectedTileSubType: (subType: TileSubType | null) => void;
  
  selectedCarpetSubType: CarpetSubType | null;
  setSelectedCarpetSubType: (subType: CarpetSubType | null) => void;
  
  uploadedImage: string | null;
  setUploadedImage: (image: string | null) => void;
  
  // Convenience accessors for flow
  plankWidth: number;
  setPlankWidth: (width: number) => void;
  
  direction: 0 | 90;
  setDirection: (dir: 0 | 90) => void;
  
  finishType: "matte" | "satin" | "gloss";
  setFinishType: (type: "matte" | "satin" | "gloss") => void;

  // Current visualization state
  currentImage: string | null;
  setCurrentImage: (image: string | null) => void;
  
  currentMask: string | null;
  setCurrentMask: (mask: string | null) => void;
  
  processedImage: string | null;
  setProcessedImage: (image: string | null) => void;

  selectedFlooringType: FlooringType;
  setSelectedFlooringType: (type: FlooringType) => void;

  selectedTexture: FlooringTexture | null;
  setSelectedTexture: (texture: FlooringTexture | null) => void;

  flooringSettings: FlooringSettings;
  updateFlooringSettings: (settings: Partial<FlooringSettings>) => void;

  isDetecting: boolean;
  setIsDetecting: (detecting: boolean) => void;

  showComparison: boolean;
  setShowComparison: (show: boolean) => void;

  // Projects (contractor mode)
  projects: Project[];
  selectedProjectId: string | null;
  selectedRoomId: string | null;

  createProject: (name: string, customer?: { name?: string; email?: string; phone?: string; address?: string }) => void;
  selectProject: (projectId: string) => void;
  deleteProject: (projectId: string) => void;
  
  addRoom: (projectId: string, name: string) => void;
  selectRoom: (projectId: string, roomId: string) => void;
  deleteRoom: (projectId: string, roomId: string) => void;
  updateRoom: (projectId: string, roomId: string, updates: Partial<Room>) => void;
  
  saveCurrentToRoom: () => void;

  // Reset
  reset: () => void;
}

const defaultSettings: FlooringSettings = {
  textureId: "",
  plankWidth: 5,
  direction: 0,
  finishType: "satin",
};

export const useAppStore = create<AppState>((set, get) => ({
  // Mode
  mode: "visualizer",
  setMode: (mode) => set({ mode }),

  // Flow state
  selectedType: null,
  setSelectedType: (type) => set({ 
    selectedType: type, 
    selectedWoodSubType: null,
    selectedTileSubType: null,
    selectedCarpetSubType: null,
    selectedFlooringType: type || "wood",
  }),
  
  selectedWoodSubType: null,
  setSelectedWoodSubType: (subType) => set({ selectedWoodSubType: subType }),
  
  selectedTileSubType: null,
  setSelectedTileSubType: (subType) => set({ selectedTileSubType: subType }),
  
  selectedCarpetSubType: null,
  setSelectedCarpetSubType: (subType) => set({ selectedCarpetSubType: subType }),
  
  uploadedImage: null,
  setUploadedImage: (image) => set({ 
    uploadedImage: image,
    currentImage: image,
  }),

  // Convenience accessors
  plankWidth: 5,
  setPlankWidth: (width) => set((state) => ({ 
    plankWidth: width,
    flooringSettings: { ...state.flooringSettings, plankWidth: width },
  })),
  
  direction: 0,
  setDirection: (dir) => set((state) => ({
    direction: dir,
    flooringSettings: { ...state.flooringSettings, direction: dir },
  })),
  
  finishType: "satin",
  setFinishType: (type) => set((state) => ({
    finishType: type,
    flooringSettings: { ...state.flooringSettings, finishType: type },
  })),

  // Visualization state
  currentImage: null,
  setCurrentImage: (image) => set({ currentImage: image, currentMask: null, processedImage: null }),
  
  currentMask: null,
  setCurrentMask: (mask) => set({ currentMask: mask }),
  
  processedImage: null,
  setProcessedImage: (image) => set({ processedImage: image }),

  selectedFlooringType: "wood",
  setSelectedFlooringType: (type) => set({ selectedFlooringType: type, selectedTexture: null }),

  selectedTexture: null,
  setSelectedTexture: (texture) => set((state) => ({
    selectedTexture: texture,
    selectedFlooringType: texture?.type || state.selectedFlooringType,
    flooringSettings: texture ? { ...state.flooringSettings, textureId: texture.id } : state.flooringSettings,
  })),

  flooringSettings: defaultSettings,
  updateFlooringSettings: (settings) => set((state) => ({
    flooringSettings: { ...state.flooringSettings, ...settings },
  })),

  isDetecting: false,
  setIsDetecting: (detecting) => set({ isDetecting: detecting }),

  showComparison: false,
  setShowComparison: (show) => set({ showComparison: show }),

  // Projects
  projects: [],
  selectedProjectId: null,
  selectedRoomId: null,

  createProject: (name, customer) => {
    const newProject: Project = {
      id: crypto.randomUUID(),
      name,
      customerName: customer?.name,
      customerEmail: customer?.email,
      customerPhone: customer?.phone,
      address: customer?.address,
      rooms: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    set((state) => ({
      projects: [...state.projects, newProject],
      selectedProjectId: newProject.id,
    }));
  },

  selectProject: (projectId) => set({ selectedProjectId: projectId, selectedRoomId: null }),

  deleteProject: (projectId) => set((state) => ({
    projects: state.projects.filter(p => p.id !== projectId),
    selectedProjectId: state.selectedProjectId === projectId ? null : state.selectedProjectId,
    selectedRoomId: state.selectedProjectId === projectId ? null : state.selectedRoomId,
  })),

  addRoom: (projectId, name) => {
    const newRoom: Room = {
      id: crypto.randomUUID(),
      name,
      originalImage: "",
      createdAt: new Date(),
    };
    set((state) => ({
      projects: state.projects.map(p => 
        p.id === projectId 
          ? { ...p, rooms: [...p.rooms, newRoom], updatedAt: new Date() }
          : p
      ),
      selectedRoomId: newRoom.id,
    }));
  },

  selectRoom: (projectId, roomId) => {
    const project = get().projects.find(p => p.id === projectId);
    const room = project?.rooms.find(r => r.id === roomId);
    
    if (room) {
      set({
        selectedProjectId: projectId,
        selectedRoomId: roomId,
        currentImage: room.originalImage || null,
        currentMask: room.floorMask || null,
        processedImage: room.processedImage || null,
        flooringSettings: room.flooringSettings || defaultSettings,
      });
    }
  },

  deleteRoom: (projectId, roomId) => set((state) => ({
    projects: state.projects.map(p => 
      p.id === projectId 
        ? { ...p, rooms: p.rooms.filter(r => r.id !== roomId), updatedAt: new Date() }
        : p
    ),
    selectedRoomId: state.selectedRoomId === roomId ? null : state.selectedRoomId,
  })),

  updateRoom: (projectId, roomId, updates) => set((state) => ({
    projects: state.projects.map(p => 
      p.id === projectId 
        ? {
            ...p,
            rooms: p.rooms.map(r => r.id === roomId ? { ...r, ...updates } : r),
            updatedAt: new Date(),
          }
        : p
    ),
  })),

  saveCurrentToRoom: () => {
    const state = get();
    if (!state.selectedProjectId || !state.selectedRoomId) return;
    
    state.updateRoom(state.selectedProjectId, state.selectedRoomId, {
      originalImage: state.currentImage || undefined,
      processedImage: state.processedImage || undefined,
      floorMask: state.currentMask || undefined,
      flooringSettings: state.flooringSettings,
    });
  },

  reset: () => set({
    currentImage: null,
    currentMask: null,
    processedImage: null,
    selectedTexture: null,
    flooringSettings: defaultSettings,
    showComparison: false,
    selectedType: null,
    selectedWoodSubType: null,
    uploadedImage: null,
  }),
}));
