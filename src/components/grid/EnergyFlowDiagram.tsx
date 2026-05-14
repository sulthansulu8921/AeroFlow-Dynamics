import React from 'react';
import { motion } from 'framer-motion';
import { useGridStore } from '../../store/gridStore';

// ── SVG Wind Turbine icon ────────────────────────────────────────────────────
const TurbineIcon: React.FC<{ online: boolean; color: string }> = ({ online, color }) => (
    <svg viewBox="0 0 40 56" width="38" height="54" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Mast */}
        <line x1="20" y1="28" x2="20" y2="54" stroke={online ? '#334155' : '#1e293b'} strokeWidth="2.5" strokeLinecap="round" />
        {/* Base */}
        <line x1="12" y1="54" x2="28" y2="54" stroke={online ? '#334155' : '#1e293b'} strokeWidth="2.5" strokeLinecap="round" />
        {/* Platform glow ring */}
        {online && (
            <motion.ellipse
                cx="20" cy="54" rx="10" ry="2.5"
                fill={color} opacity={0.25}
                animate={{ opacity: [0.15, 0.4, 0.15] }}
                transition={{ duration: 2, repeat: Infinity }}
            />
        )}
        {/* Blades */}
        <motion.g
            transform-origin="20 28"
            style={{ transformOrigin: '20px 28px' }}
            animate={{ rotate: online ? 360 : 0 }}
            transition={{ duration: online ? 4 : 0, repeat: Infinity, ease: 'linear' }}
        >
            {/* Blade 1 – up */}
            <path d="M20 28 L18.5 6 C18.5 6 21.5 6 20 28Z" fill={color} opacity={0.9} />
            {/* Blade 2 – lower-right */}
            <path d="M20 28 L33 38 C33 38 31.5 40.5 20 28Z" fill={color} opacity={0.7} />
            {/* Blade 3 – lower-left */}
            <path d="M20 28 L7 38 C7 38 8.5 40.5 20 28Z" fill={color} opacity={0.7} />
        </motion.g>
        {/* Hub */}
        <circle cx="20" cy="28" r="3" fill={color} />
    </svg>
);

// ── Central Grid Node ─────────────────────────────────────────────────────────
const GridNode: React.FC<{ totalMW: number }> = ({ totalMW: _totalMW }) => (
    <div className="relative flex flex-col items-center">
        <motion.div
            className="relative w-16 h-16 rounded-xl flex items-center justify-center"
            style={{
                background: 'linear-gradient(135deg, #0d2a1a 0%, #0a1f14 100%)',
                border: '1px solid rgba(110, 231, 183, 0.4)',
                boxShadow: '0 0 24px rgba(110, 231, 183, 0.2), inset 0 0 12px rgba(110, 231, 183, 0.05)',
            }}
            animate={{ boxShadow: ['0 0 16px rgba(110,231,183,0.15)', '0 0 32px rgba(110,231,183,0.35)', '0 0 16px rgba(110,231,183,0.15)'] }}
            transition={{ duration: 2, repeat: Infinity }}
        >
            {/* Lightning bolt */}
            <svg viewBox="0 0 24 24" width="28" height="28">
                <polygon points="13,2 4,14 12,14 11,22 20,10 12,10" fill="#6ee7b7" />
            </svg>
            {/* Right bar */}
            <div className="absolute right-1 top-3 bottom-3 w-1.5 rounded-full bg-emerald-400/80" />
        </motion.div>
    </div>
);

// ── Animated flow line (SVG) ──────────────────────────────────────────────────
const FlowLine: React.FC<{ online: boolean; reversed?: boolean }> = ({ online, reversed }) => {
    const color = online ? '#6ee7b7' : '#1e293b';
    return (
        <svg width="48" height="10" viewBox="0 0 48 10" fill="none" style={{ flexShrink: 0 }}>
            <line x1="0" y1="5" x2="48" y2="5" stroke="#1e293b" strokeWidth="1.5" />
            {online && (
                <motion.line
                    x1={reversed ? 48 : 0} y1="5" x2={reversed ? 0 : 48} y2="5"
                    stroke={color}
                    strokeWidth="2"
                    strokeDasharray="8 6"
                    animate={{ strokeDashoffset: [0, reversed ? 56 : -56] }}
                    transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
                />
            )}
            {/* Node dot */}
            <circle cx="24" cy="5" r="3" fill={online ? color : '#1e293b'} opacity={online ? 0.8 : 1} />
        </svg>
    );
};

// ── Arrow line to grid ────────────────────────────────────────────────────────
const ArrowLine: React.FC<{ totalMW: number }> = ({ totalMW }) => {
    const active = totalMW > 0;
    return (
        <svg width="72" height="10" viewBox="0 0 72 10" fill="none" style={{ flexShrink: 0 }}>
            <line x1="0" y1="5" x2="60" y2="5" stroke={active ? '#6ee7b7' : '#1e293b'} strokeWidth="2" />
            <polygon points="60,1 72,5 60,9" fill={active ? '#6ee7b7' : '#1e293b'} />
            {active && (
                <motion.line
                    x1="0" y1="5" x2="60" y2="5"
                    stroke="#6ee7b7"
                    strokeWidth="2.5"
                    strokeDasharray="10 8"
                    animate={{ strokeDashoffset: [0, -54] }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                />
            )}
        </svg>
    );
};

// ── Main Component ────────────────────────────────────────────────────────────
const EnergyFlowDiagram: React.FC = React.memo(() => {
    const turbines = useGridStore((s) => s.turbines);
    const totalOutputMW = useGridStore((s) => s.totalOutputMW);

    const getColor = (health: string, online: boolean) => {
        if (!online) return '#334155';
        switch (health) {
            case 'optimal': return '#6ee7b7';
            case 'warning': return '#fcd34d';
            case 'critical': return '#fca5a5';
            default: return '#475569';
        }
    };

    const left = turbines.slice(0, Math.ceil(turbines.length / 2));
    const right = turbines.slice(Math.ceil(turbines.length / 2));

    return (
        <div
            className="glass-panel p-5 mb-6"
            style={{ background: 'linear-gradient(180deg, rgba(10,20,15,0.95) 0%, rgba(5,10,8,0.98) 100%)' }}
        >
            {/* Header */}
            <p className="text-[10px] font-bold tracking-[0.2em] text-white/30 uppercase mb-6">Energy Flow</p>

            {/* Flow Row */}
            <div className="flex items-center justify-center gap-0 overflow-x-auto pb-1">

                {/* Left turbines */}
                {left.map((t, _i) => {
                    const color = getColor(t.health, t.online);
                    return (
                        <React.Fragment key={t.id}>
                            {/* Turbine + label */}
                            <div className="flex flex-col items-center" style={{ minWidth: 56 }}>
                                <TurbineIcon online={t.online} color={color} />
                                <p className="text-[9px] font-mono text-white/40 mt-1">{t.id}</p>
                                <p
                                    className="text-[10px] font-bold font-mono"
                                    style={{ color: t.online ? color : '#475569' }}
                                >
                                    {t.online ? t.outputMW.toFixed(2) : '—'} <span className="text-white/30 font-normal">MW</span>
                                </p>
                            </div>
                            {/* Flow line between turbines / toward centre */}
                            <FlowLine online={t.online} />
                        </React.Fragment>
                    );
                })}

                {/* Central grid node */}
                <GridNode totalMW={totalOutputMW} />

                {/* Right turbines */}
                {right.map((t, _i) => {
                    const color = getColor(t.health, t.online);
                    return (
                        <React.Fragment key={t.id}>
                            {/* Flow line from centre */}
                            <FlowLine online={t.online} reversed />
                            {/* Turbine + label */}
                            <div className="flex flex-col items-center" style={{ minWidth: 56 }}>
                                <TurbineIcon online={t.online} color={color} />
                                <p className="text-[9px] font-mono text-white/40 mt-1">{t.id}</p>
                                <p
                                    className="text-[10px] font-bold font-mono"
                                    style={{ color: t.online ? color : '#475569' }}
                                >
                                    {t.online ? t.outputMW.toFixed(2) : '—'} <span className="text-white/30 font-normal">MW</span>
                                </p>
                            </div>
                        </React.Fragment>
                    );
                })}

                {/* Arrow → TO GRID */}
                <ArrowLine totalMW={totalOutputMW} />

                {/* TO GRID total */}
                <div className="flex flex-col items-start ml-2" style={{ minWidth: 80 }}>
                    <p className="text-[9px] font-bold tracking-widest text-white/30 uppercase">To Grid</p>
                    <motion.p
                        key={Math.round(totalOutputMW * 10)}
                        className="text-2xl font-black font-mono"
                        style={{ color: totalOutputMW > 0 ? '#6ee7b7' : '#475569' }}
                        initial={{ opacity: 0.6 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                    >
                        {totalOutputMW.toFixed(2)}
                        <span className="text-sm text-white/40 font-normal ml-1">MW</span>
                    </motion.p>
                </div>
            </div>
        </div>
    );
});

export default EnergyFlowDiagram;
