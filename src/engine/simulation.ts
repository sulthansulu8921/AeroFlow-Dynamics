import { useGridStore } from '../store/gridStore';

let intervalId: ReturnType<typeof setInterval> | null = null;

export const startSimulation = () => {
    if (intervalId) return;

    // High frequency update for real-time feel
    intervalId = setInterval(() => {
        // We use the store's tick directly
        // Note: This must be called outside of React render cycle
        useGridStore.getState().tick();
    }, 500);
};

export const stopSimulation = () => {
    if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
    }
};

export const isSimulationRunning = () => intervalId !== null;
