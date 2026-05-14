import type { Turbine, GridState, AtmosphericData } from '../types';
import { calculatePowerOutput, calculateStress, determineHealthStatus, calculateGridStability } from './calculations';

export class SimulationEngine {
    /**
     * Core simulation tick logic.
     * Separating this from the store allows for easier testing and scaling.
     */
    static processTick(state: GridState): {
        nextTurbines: Turbine[];
        totalOutput: number;
        stability: number;
        nextAtmospheric: AtmosphericData;
    } {
        const nextTurbines = state.turbines.map(t => {
            // 1. Local Environmental Variance
            const localWind = state.windSpeed + (Math.random() - 0.5) * 2;

            // 2. Physics & Stress Calculations
            let nextStress = calculateStress(localWind, t.bladeAngle, t.stress);

            // 3. Autonomous Behaviors (Self-Healing & Cooldown)
            if (!t.online) {
                nextStress = Math.max(0, t.stress - 2.0); // Cooldown logic
            }

            const nextHealth = determineHealthStatus(nextStress, t.online && !t.maintenanceMode);

            // 4. Optimization Layer (Auto-Pilot)
            let nextAngle = t.bladeAngle;
            if (state.autoPilot && t.online && !t.maintenanceMode) {
                const optimal = Math.max(0, Math.min(90, (localWind - 4) * 2));
                nextAngle = t.bladeAngle + (optimal - t.bladeAngle) * 0.1;
            }

            // 5. Safety Protocols (Emergency Shutdown & Recovery)
            let stillOnline = t.online && nextStress < 95;

            if (state.autoPilot && !t.online && !t.maintenanceMode) {
                if (localWind < 25 && nextStress < 50) {
                    stillOnline = true; // Auto-recovery
                }
            }

            // 6. Quantum Predictive Analytics (Working Model)
            let predictedStress = nextStress;
            if (state.quantumTelemetry) {
                // Predictive algorithm: Projected stress based on instantaneous wind spike
                const stressDelta = nextStress - t.stress;
                predictedStress = Math.max(0, Math.min(100, nextStress + (stressDelta * 8)));
            }

            // 7. Output Generation
            const nextOutput = stillOnline && !t.maintenanceMode ?
                calculatePowerOutput(localWind, nextAngle, t.efficiency, true) : 0;

            return {
                ...t,
                windSpeed: localWind,
                stress: nextStress,
                health: nextHealth,
                outputMW: nextOutput,
                online: stillOnline,
                bladeAngle: nextAngle,
                predictedStress,
            };
        });

        // 7. Grid Aggregation
        const totalOutput = nextTurbines.reduce((acc, t) => acc + t.outputMW, 0);
        const stability = calculateGridStability(nextTurbines);

        // 8. Dynamic Atmospheric Shifts
        const nextAtmospheric: AtmosphericData = {
            temperature: state.atmosphericData.temperature + (Math.random() - 0.5) * 0.2,
            humidity: Math.max(0, Math.min(100, state.atmosphericData.humidity + (Math.random() - 0.5) * 0.5)),
            airDensity: Math.max(1.1, Math.min(1.3, state.atmosphericData.airDensity + (Math.random() - 0.5) * 0.001)),
            visibility: Math.max(5, Math.min(25, state.atmosphericData.visibility + (Math.random() - 0.5) * 0.1)),
        };

        return {
            nextTurbines,
            totalOutput,
            stability,
            nextAtmospheric
        };
    }

    /**
     * Scalable population generator for large-scale grid simulations.
     */
    static generateTurbines(count: number): Turbine[] {
        return Array.from({ length: count }).map((_, i) => ({
            id: `T-${(i + 1).toString().padStart(3, '0')}`,
            windSpeed: 12.0,
            bladeAngle: 15,
            stress: 0,
            outputMW: 0,
            health: 'optimal',
            maintenanceMode: false,
            online: true,
            efficiency: 0.95 + (Math.random() * 0.04),
        }));
    }
}
