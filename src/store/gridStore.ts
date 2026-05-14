import { create } from 'zustand';
import type { GridState, Turbine, ActiveTab, AtmosphericData } from '../types';
import { ENVIRONMENTAL_PRESETS } from '../engine/presets';
import { SimulationEngine } from '../engine/SimulationEngine';

interface GridActions {
    setActiveTab: (tab: ActiveTab) => void;
    setWindSpeed: (speed: number) => void;
    toggleSimulation: () => void;
    resetGrid: () => void;
    applyPreset: (presetId: string) => void;
    updateTurbine: (id: string, updates: Partial<Turbine>) => void;
    toggleAutoPilot: () => void;
    toggleQuantumTelemetry: () => void;
    setGridSize: (count: number) => void;
    tick: () => void;
}

const DEFAULT_TURBINE_COUNT = 6;

const INITIAL_ATMOSPHERIC: AtmosphericData = {
    humidity: 64,
    airDensity: 1.225,
    visibility: 12.4,
    temperature: 14.5
};

export const useGridStore = create<GridState & GridActions>((set, get) => ({
    activeTab: 'dashboard',
    turbines: SimulationEngine.generateTurbines(DEFAULT_TURBINE_COUNT),
    totalOutputMW: 0,
    gridStability: 100,
    isSimulating: true,
    autoPilot: true,
    quantumTelemetry: false,
    windSpeed: 12.0,
    lastUpdate: Date.now(),
    history: [],
    atmosphericData: INITIAL_ATMOSPHERIC,

    setActiveTab: (tab) => set({ activeTab: tab }),
    setWindSpeed: (speed) => set({ windSpeed: speed }),

    toggleSimulation: () => set((state) => ({ isSimulating: !state.isSimulating })),

    resetGrid: () => set((state) => ({
        turbines: SimulationEngine.generateTurbines(state.turbines.length),
        totalOutputMW: 0,
        gridStability: 100,
        windSpeed: 12.0,
        lastUpdate: Date.now(),
        history: [],
    })),

    applyPreset: (presetId) => {
        const preset = ENVIRONMENTAL_PRESETS.find(p => p.id === presetId);
        if (preset) {
            set({ windSpeed: preset.windSpeed });
        }
    },

    updateTurbine: (id, updates) => set((state) => ({
        turbines: state.turbines.map(t => t.id === id ? { ...t, ...updates } : t)
    })),

    toggleAutoPilot: () => set((state) => ({ autoPilot: !state.autoPilot })),

    toggleQuantumTelemetry: () => set((state) => ({ quantumTelemetry: !state.quantumTelemetry })),

    setGridSize: (count) => set({
        turbines: SimulationEngine.generateTurbines(count),
        totalOutputMW: 0,
        gridStability: 100,
        history: []
    }),

    tick: () => {
        const state = get();
        if (!state.isSimulating) return;

        const { nextTurbines, totalOutput, stability, nextAtmospheric } = SimulationEngine.processTick(state);

        const newHistoryPoint = {
            timestamp: Date.now(),
            totalOutputMW: totalOutput,
            gridStability: stability,
            averageStress: nextTurbines.reduce((acc, t) => acc + t.stress, 0) / nextTurbines.length
        };

        set({
            turbines: nextTurbines,
            totalOutputMW: totalOutput,
            gridStability: stability,
            lastUpdate: Date.now(),
            history: [...state.history, newHistoryPoint].slice(-120),
            atmosphericData: nextAtmospheric,
        });
    }
}));
