import React from 'react';
import { Play, Pause, RotateCcw, Wind, Zap, CloudRain, Sun, Bot } from 'lucide-react';
import { useGridStore } from '../../store/gridStore';
import { ENVIRONMENTAL_PRESETS } from '../../engine/presets';

const GlobalControls: React.FC = () => {
    const {
        windSpeed, setWindSpeed,
        isSimulating, toggleSimulation,
        resetGrid, applyPreset,
        totalOutputMW, gridStability,
        autoPilot, toggleAutoPilot
    } = useGridStore();

    return (
        <div className="glass-panel p-6 mb-8 flex flex-wrap gap-8 items-center justify-between">
            {/* Real-time Counters */}
            <div className="flex gap-8">
                <div className="flex flex-col">
                    <span className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Total Output</span>
                    <span className="text-2xl font-mono font-bold text-accent-primary">
                        {totalOutputMW.toFixed(2)} <span className="text-xs">MW</span>
                    </span>
                </div>
                <div className="flex flex-col">
                    <span className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Grid Stability</span>
                    <span className={`text-2xl font-mono font-bold ${gridStability > 80 ? 'text-accent-success' : 'text-accent-warning'}`}>
                        {gridStability.toFixed(1)}<span className="text-xs">%</span>
                    </span>
                </div>
            </div>

            {/* Wind Control */}
            <div className="flex-1 min-w-[200px] max-w-md">
                <div className="flex justify-between mb-2">
                    <span className="text-[10px] text-white/40 uppercase tracking-widest font-bold flex items-center gap-2">
                        <Wind size={12} /> Global Wind Velocity
                    </span>
                    <span className="text-sm font-mono font-bold">{windSpeed.toFixed(1)} m/s</span>
                </div>
                <input
                    type="range"
                    min="0"
                    max="35"
                    step="0.1"
                    value={windSpeed}
                    onChange={(e) => setWindSpeed(parseFloat(e.target.value))}
                    className="w-full h-1.5 bg-white/5 rounded-full appearance-none cursor-pointer accent-accent-primary"
                />
            </div>

            {/* Preset Controls */}
            <div className="flex gap-2">
                {ENVIRONMENTAL_PRESETS.map((preset) => (
                    <button
                        key={preset.id}
                        onClick={() => applyPreset(preset.id)}
                        className="p-2.5 glass-card hover:bg-white/10 text-white/60 hover:text-white flex items-center gap-2"
                        title={preset.description}
                    >
                        {preset.id === 'calm' && <Sun size={16} />}
                        {preset.id === 'storm' && <CloudRain size={16} />}
                        {preset.id === 'peak' && <Zap size={16} />}
                        {preset.id === 'optimal' && <Wind size={16} />}
                        <span className="text-xs font-medium hidden md:block">{preset.name}</span>
                    </button>
                ))}
            </div>

            {/* Simulation Controls */}
            <div className="flex gap-3 pl-8 border-l border-white/5">
                <button
                    onClick={toggleAutoPilot}
                    className={`px-4 rounded-xl flex items-center gap-2 transition-all text-xs font-bold uppercase tracking-widest ${autoPilot ? 'bg-accent-primary/20 text-accent-primary border border-accent-primary/20 shadow-[0_0_15px_rgba(14,165,233,0.3)]' : 'bg-white/5 text-white/40 border border-white/10'}`}
                >
                    <Bot size={16} />
                    Auto-Pilot {autoPilot ? 'ON' : 'OFF'}
                </button>
                <button
                    onClick={toggleSimulation}
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${isSimulating ? 'bg-accent-warning/20 text-accent-warning hover:bg-accent-warning/30' : 'bg-accent-success/20 text-accent-success hover:bg-accent-success/30'}`}
                >
                    {isSimulating ? <Pause size={20} /> : <Play size={20} />}
                </button>
                <button
                    onClick={resetGrid}
                    className="w-12 h-12 bg-white/5 text-white/40 hover:text-white hover:bg-white/10 rounded-xl flex items-center justify-center transition-all"
                >
                    <RotateCcw size={20} />
                </button>
            </div>
        </div>
    );
};

export default GlobalControls;
