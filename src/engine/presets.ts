import type { EnvironmentalPreset } from '../types';

export const ENVIRONMENTAL_PRESETS: EnvironmentalPreset[] = [
    {
        id: 'calm',
        name: 'Calm Day',
        windSpeed: 4.5,
        description: 'Optimal operating conditions with low stress.',
    },
    {
        id: 'optimal',
        name: 'Nominal Operations',
        windSpeed: 12.0,
        description: 'Steady wind for maximum power generation.',
    },
    {
        id: 'storm',
        name: 'Storm Warning',
        windSpeed: 28.5,
        description: 'High wind speeds requiring blade pitch adjustments to prevent structural failure.',
    },
    {
        id: 'peak',
        name: 'Grid Peak',
        windSpeed: 18.0,
        description: 'High demand period, prioritizing output over stress margins.',
    },
];
