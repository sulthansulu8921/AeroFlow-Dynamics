import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Users } from 'lucide-react';
import { useGridStore } from '../../store/gridStore';

const SystemConfig: React.FC = () => {
    const {
        turbines, setGridSize, isSimulating, toggleSimulation,
        autoPilot, toggleAutoPilot, quantumTelemetry, toggleQuantumTelemetry
    } = useGridStore();
    const turbineCount = turbines.length;

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Fleet Scaling */}
                <div className="glass-panel p-8">
                    <div className="flex items-center gap-4 mb-8 text-accent-primary">
                        <Users size={24} />
                        <h3 className="text-xl font-bold uppercase tracking-widest">Fleet Operations Scaling</h3>
                    </div>

                    <div className="space-y-6">
                        <div className="flex justify-between items-end">
                            <div>
                                <span className="text-[10px] text-white/40 uppercase font-bold tracking-[0.2em] block mb-1">Active Turbine Clusters</span>
                                <div className="text-4xl font-mono font-bold">{turbineCount}</div>
                            </div>
                            <div className="text-right">
                                <span className="text-[10px] text-white/40 uppercase font-bold tracking-[0.2em] block mb-1">Max Capacity</span>
                                <div className="text-xl font-mono font-bold text-white/20">100 UNITS</div>
                            </div>
                        </div>

                        <div className="pt-4">
                            <input
                                type="range"
                                min="1"
                                max="100"
                                value={turbineCount}
                                onChange={(e) => setGridSize(parseInt(e.target.value))}
                                className="w-full h-2 bg-white/5 rounded-full appearance-none cursor-pointer accent-accent-primary"
                            />
                            <div className="flex justify-between mt-4 text-[10px] font-bold text-white/20 uppercase tracking-widest">
                                <span>Single Node</span>
                                <span>Enterprise Grid</span>
                            </div>
                        </div>

                        <div className="bg-accent-primary/5 border border-accent-primary/10 rounded-xl p-4 mt-8">
                            <p className="text-xs text-accent-primary/60 italic leading-relaxed">
                                Note: Scaling the fleet size dynamically redistributes the grid's load-balancing algorithms. Larger fleets require higher bandwidth for the Unified Radar Hub.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Performance Analytics */}
                <div className="glass-panel p-8">
                    <div className="flex items-center gap-4 mb-8 text-accent-secondary">
                        <Cpu size={24} />
                        <h3 className="text-xl font-bold uppercase tracking-widest">Engine Performance</h3>
                    </div>

                    <div className="space-y-8">
                        <ConfigToggle
                            label="High-Frequency Tick Engine"
                            description="500ms real-time state synchronization"
                            active={isSimulating}
                            onClick={toggleSimulation}
                        />
                        <ConfigToggle
                            label="Neural Auto-Pilot"
                            description="AI-driven pitch optimization (v2.4.0)"
                            active={autoPilot}
                            onClick={toggleAutoPilot}
                        />
                        <ConfigToggle
                            label="Quantum Telemetry"
                            description="Predictive stress modeling algorithms"
                            active={quantumTelemetry}
                            onClick={toggleQuantumTelemetry}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

const ConfigToggle = ({ label, description, active, onClick, disabled }: { label: string, description: string, active: boolean, onClick?: () => void, disabled?: boolean }) => (
    <div className={`flex items-center justify-between group ${disabled ? 'opacity-50' : 'cursor-pointer'}`} onClick={!disabled ? onClick : undefined}>
        <div>
            <h4 className="text-sm font-bold text-white/90 group-hover:text-white transition-colors">{label}</h4>
            <p className="text-xs text-white/40">{description}</p>
        </div>
        <div className={`w-12 h-6 rounded-full p-1 transition-colors ${active ? 'bg-accent-primary' : 'bg-white/10'}`}>
            <motion.div
                animate={{ x: active ? 24 : 0 }}
                className="w-4 h-4 bg-white rounded-full shadow-lg"
            />
        </div>
    </div>
);

export default SystemConfig;
