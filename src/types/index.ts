export type HealthStatus = 'optimal' | 'warning' | 'critical' | 'offline';

export interface Turbine {
    id: string;
    windSpeed: number;
    bladeAngle: number;
    stress: number;
    outputMW: number;
    health: HealthStatus;
    maintenanceMode: boolean;
    online: boolean;
    efficiency: number;
    predictedStress?: number;
}

export type ActiveTab = 'dashboard' | 'turbines' | 'telemetry' | 'security' | 'config';

export interface AtmosphericData {
    humidity: number;
    airDensity: number;
    visibility: number;
    temperature: number;
}

export interface GridState {
    activeTab: ActiveTab;
    turbines: Turbine[];
    totalOutputMW: number;
    gridStability: number;
    isSimulating: boolean;
    autoPilot: boolean;
    quantumTelemetry: boolean;
    windSpeed: number;
    lastUpdate: number;
    atmosphericData: AtmosphericData;
    history: {
        timestamp: number;
        totalOutputMW: number;
        gridStability: number;
        averageStress: number;
    }[];
}

export interface EnvironmentalPreset {
    id: string;
    name: string;
    windSpeed: number;
    description: string;
}
