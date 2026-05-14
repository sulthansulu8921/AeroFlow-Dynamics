import type { HealthStatus, Turbine } from '../types';

const MAX_TURBINE_MW = 5.0;
const OPTIMAL_WIND_SPEED = 12.0; // m/s
const CUT_OFF_WIND_SPEED = 25.0; // m/s

/**
 * Calculates the mechanical stress on a turbine based on wind speed and blade angle.
 * Optimal blade angle changes with wind speed.
 */
export const calculateStress = (windSpeed: number, bladeAngle: number, currentStress: number): number => {
    // Simple heuristic: optimal angle is roughly (windSpeed - 4) * 2
    const optimalAngle = Math.max(0, Math.min(90, (windSpeed - 4) * 2));
    const angleDelta = Math.abs(bladeAngle - optimalAngle);

    // Stress increases if wind speed is high OR if angle is far from optimal
    let stressDelta = (windSpeed / 15) * (angleDelta / 5);

    // High wind penalty
    if (windSpeed > CUT_OFF_WIND_SPEED) {
        stressDelta += (windSpeed - CUT_OFF_WIND_SPEED) * 2;
    }

    // Natural recovery if stress is high but conditions are better
    const recovery = currentStress > 0 ? 0.5 : 0;

    const nextStress = currentStress + stressDelta - recovery;
    return Math.max(0, Math.min(100, nextStress));
};

/**
 * Calculates the power output in MW based on wind speed, blade angle, and efficiency.
 */
export const calculatePowerOutput = (windSpeed: number, bladeAngle: number, efficiency: number, online: boolean): number => {
    if (!online || windSpeed < 3 || windSpeed > 30) return 0;

    // Efficiency of power conversion based on blade angle
    const optimalAngle = Math.max(0, Math.min(90, (windSpeed - 4) * 2));
    const angleFactor = Math.cos((Math.abs(bladeAngle - optimalAngle) * Math.PI) / 180);

    // Power curve approximation
    let power = (windSpeed / OPTIMAL_WIND_SPEED) * MAX_TURBINE_MW;

    // Cap at max power
    power = Math.min(MAX_TURBINE_MW, power);

    return power * angleFactor * efficiency;
};

/**
 * Determines the health status based on stress and other factors.
 */
export const determineHealthStatus = (stress: number, online: boolean): HealthStatus => {
    if (!online) return 'offline';
    if (stress > 85) return 'critical';
    if (stress > 60) return 'warning';
    return 'optimal';
};

/**
 * Calculates grid stability based on total output and individual turbine health.
 */
export const calculateGridStability = (turbines: Turbine[]): number => {
    const onlineCount = turbines.filter(t => t.online).length;
    if (onlineCount === 0) return 0;

    const avgStress = turbines.reduce((acc, t) => acc + t.stress, 0) / turbines.length;
    const healthPenalty = turbines.filter(t => t.health === 'critical').length * 10;

    let stability = 100 - (avgStress / 2) - healthPenalty;

    // Dampen jitter
    return Math.max(0, Math.min(100, stability));
};
