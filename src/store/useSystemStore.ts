import { create } from 'zustand';

interface SystemState {
    mouseCoords: { x: number; y: number };
    systemStatus: 'STABLE' | 'OPTIMIZING' | 'FAULT_DETECTED' | 'INITIALIZING' | 'SYNCING';
    activeContext: 'ROBCORE' | 'LATTICE' | 'SYSTEMS' | 'ARCH_CORE';
    scrollProgress: number;
    setMouseCoords: (coords: { x: number; y: number }) => void;
    setSystemStatus: (status: 'STABLE' | 'OPTIMIZING' | 'FAULT_DETECTED' | 'INITIALIZING' | 'SYNCING') => void;
    setActiveContext: (context: 'ROBCORE' | 'LATTICE' | 'SYSTEMS' | 'ARCH_CORE') => void;
    setScrollProgress: (progress: number) => void;
}

export const useSystemStore = create<SystemState>((set) => ({
    mouseCoords: { x: 0, y: 0 },
    systemStatus: 'STABLE',
    activeContext: 'ROBCORE',
    scrollProgress: 0,
    setMouseCoords: (coords) => set({ mouseCoords: coords }),
    setSystemStatus: (status) => set({ systemStatus: status }),
    setActiveContext: (context) => set({ activeContext: context }),
    setScrollProgress: (progress) => set({ scrollProgress: progress }),
}));
