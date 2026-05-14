import React from 'react';
import { useGridStore } from '../../store/gridStore';
import { motion } from 'framer-motion';
import { Cloud, Thermometer, Droplets, Eye, Activity } from 'lucide-react';

const AtmosphericPanel: React.FC = () => {
    const atmosphericData = useGridStore((state) => state.atmosphericData);

    return (
        <div className="glass-panel p-6 overflow-hidden relative">
            {/* Background Decorative Element */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent-primary/5 rounded-full blur-3xl -mr-16 -mt-16" />

            <h3 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-8 flex items-center gap-2">
                <Cloud size={16} /> Atmospheric Telemetry
            </h3>

            <div className="space-y-8">
                <TelemetryItem
                    icon={<Thermometer size={14} />}
                    label="Air Temperature"
                    value={`${atmosphericData.temperature.toFixed(1)}°C`}
                    subValue={atmosphericData.temperature > 20 ? 'HIGH' : 'NORMAL'}
                    color="text-accent-warning"
                />

                <TelemetryItem
                    icon={<Droplets size={14} />}
                    label="Relative Humidity"
                    value={`${atmosphericData.humidity.toFixed(1)}%`}
                    progress={atmosphericData.humidity}
                    color="text-accent-primary"
                />

                <TelemetryItem
                    icon={<Activity size={14} />}
                    label="Air Density"
                    value={`${atmosphericData.airDensity.toFixed(3)} kg/m³`}
                    subValue="STD-ISO"
                    color="text-accent-secondary"
                />

                <TelemetryItem
                    icon={<Eye size={14} />}
                    label="Optic Visibility"
                    value={`${atmosphericData.visibility.toFixed(1)} km`}
                    progress={(atmosphericData.visibility / 25) * 100}
                    color="text-accent-success"
                />
            </div>

            <div className="mt-8 pt-6 border-t border-white/5">
                <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                    <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold mb-2">Atmospheric Stability</p>
                    <div className="flex items-end gap-1 h-8">
                        {[40, 60, 30, 80, 50, 90, 40, 70, 30, 60].map((h, i) => (
                            <motion.div
                                key={i}
                                className="flex-1 bg-accent-primary/20 rounded-t-sm"
                                animate={{ height: `${h}%` }}
                                transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse', delay: i * 0.1 }}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

const TelemetryItem = ({ icon, label, value, subValue, progress, color }: any) => (
    <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-white/40">
            <span className="flex items-center gap-2">{icon} {label}</span>
            <span className={color}>{subValue || ''}</span>
        </div>
        <div className="flex justify-between items-end">
            <span className="text-xl font-mono font-bold leading-none">{value}</span>
        </div>
        {progress !== undefined && (
            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mt-1">
                <motion.div
                    className={`h-full ${color.replace('text-', 'bg-')}`}
                    animate={{ width: `${progress}%` }}
                    transition={{ type: 'spring', damping: 20 }}
                />
            </div>
        )}
    </div>
);

export default AtmosphericPanel;
