import React from 'react';
import { motion } from 'framer-motion';
import { Wind, Activity, Zap, AlertTriangle, Power, Settings } from 'lucide-react';
import type { Turbine } from '../../types';
import { useGridStore } from '../../store/gridStore';
import TurbineModel from './TurbineModel';

interface TurbineCardProps {
    turbine: Turbine;
}

const TurbineCard: React.FC<TurbineCardProps> = React.memo(({ turbine }) => {
    const updateTurbine = useGridStore((state) => state.updateTurbine);
    const autoPilot = useGridStore((state) => state.autoPilot);

    const getHealthColor = (health: string) => {
        switch (health) {
            case 'optimal': return 'text-accent-success';
            case 'warning': return 'text-accent-warning';
            case 'critical': return 'text-accent-danger';
            default: return 'text-accent-off';
        }
    };

    const getStatusBg = (health: string) => {
        switch (health) {
            case 'optimal': return 'shadow-[0_0_15px_rgba(16,185,129,0.3)] border-accent-success/20';
            case 'warning': return 'shadow-[0_0_15px_rgba(245,158,11,0.3)] border-accent-warning/20';
            case 'critical': return 'shadow-[0_0_15px_rgba(239,68,68,0.3)] border-accent-danger/20';
            default: return 'border-white/5';
        }
    };

    const toggleOnline = () => {
        updateTurbine(turbine.id, { online: !turbine.online });
    };

    const toggleMaintenance = () => {
        updateTurbine(turbine.id, { maintenanceMode: !turbine.maintenanceMode });
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`glass-panel p-6 relative group ${getStatusBg(turbine.health)} transition-all duration-500 overflow-hidden`}
        >
            {/* Energy Flow Visualization (Mandate Requirement) */}
            {turbine.online && turbine.outputMW > 0 && (
                <div className="absolute bottom-0 left-0 w-full h-1 pointer-events-none">
                    <svg width="100%" height="4" className="block">
                        <line
                            x1="0" y1="2" x2="100%" y2="2"
                            className="energy-line stroke-accent-primary"
                            strokeWidth="4"
                            strokeOpacity="0.4"
                        />
                    </svg>
                </div>
            )}

            {/* Header */}
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h3 className="text-lg font-bold flex items-center gap-2">
                        {turbine.id}
                        {turbine.health === 'critical' && (
                            <motion.span
                                animate={{ opacity: [1, 0, 1] }}
                                transition={{ duration: 1, repeat: Infinity }}
                            >
                                <AlertTriangle size={16} className="text-accent-danger" />
                            </motion.span>
                        )}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                        <span className={`text-xs uppercase tracking-widest font-bold ${getHealthColor(turbine.health)}`}>
                            {turbine.health}
                        </span>
                        {autoPilot && turbine.online && !turbine.maintenanceMode && (
                            <motion.span
                                animate={{ opacity: [0.6, 1, 0.6], scale: [0.95, 1, 0.95] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                                className="text-[9px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded bg-accent-primary/20 text-accent-primary border border-accent-primary/30"
                            >
                                ⚙ AI
                            </motion.span>
                        )}
                    </div>
                </div>

                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                        onClick={toggleMaintenance}
                        className={`p-2 rounded-lg transition-colors ${turbine.maintenanceMode ? 'bg-accent-warning/20 text-accent-warning' : 'bg-white/5 text-white/40 hover:text-white'}`}
                        title="Maintenance Mode"
                    >
                        <Settings size={16} />
                    </button>
                    <button
                        onClick={toggleOnline}
                        className={`p-2 rounded-lg transition-colors ${turbine.online ? 'bg-accent-success/20 text-accent-success' : 'bg-accent-danger/20 text-accent-danger'}`}
                        title={turbine.online ? "Shutdown" : "Restart"}
                    >
                        <Power size={16} />
                    </button>
                </div>
            </div>
            {/* Windmill Model Visualization */}
            <div className="flex justify-center mb-6 relative">
                <TurbineModel
                    rotationSpeed={turbine.windSpeed}
                    online={turbine.online && !turbine.maintenanceMode}
                    health={turbine.health}
                    stress={turbine.stress}
                />
            </div>
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
                <StatItem
                    icon={<Zap size={14} className="text-accent-primary" />}
                    label="Output"
                    value={`${turbine.outputMW.toFixed(2)} MW`}
                />
                <StatItem
                    icon={<Activity size={14} className="text-accent-warning" />}
                    label="Stress"
                    value={`${turbine.stress.toFixed(1)}%`}
                    progress={turbine.stress}
                    color={turbine.stress > 80 ? 'bg-accent-danger' : turbine.stress > 60 ? 'bg-accent-warning' : 'bg-accent-success'}
                />
                <StatItem
                    icon={<Wind size={14} className="text-accent-primary" />}
                    label="Wind"
                    value={`${turbine.windSpeed.toFixed(1)} m/s`}
                />
                <StatItem
                    icon={<Settings size={14} className="text-accent-secondary" />}
                    label="Blade Angle"
                    value={`${turbine.bladeAngle.toFixed(1)}°`}
                    progress={turbine.bladeAngle}
                    color={autoPilot ? 'bg-accent-primary' : 'bg-white/20'}
                />
            </div>

            {!turbine.online && (
                <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px] rounded-2xl flex items-center justify-center z-20">
                    <div className="text-center">
                        <Power size={32} className="text-accent-danger mx-auto mb-2" />
                        <p className="text-sm font-bold text-accent-danger uppercase tracking-tighter">System Offline</p>
                    </div>
                </div>
            )}
        </motion.div>
    );
});

const StatItem = ({ icon, label, value, progress, color }: { icon: React.ReactNode, label: string, value: string, progress?: number, color?: string }) => (
    <div className="space-y-1">
        <div className="flex items-center gap-1 text-[10px] text-white/40 uppercase font-bold tracking-widest">
            {icon} {label}
        </div>
        <div className="text-sm font-mono font-bold text-white/90">{value}</div>
        {progress !== undefined && (
            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    className={`h-full ${color}`}
                />
            </div>
        )}
    </div>
);

export default TurbineCard;
