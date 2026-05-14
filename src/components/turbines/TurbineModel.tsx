import React from 'react';

interface TurbineModelProps {
    rotationSpeed: number;
    online: boolean;
    health: 'optimal' | 'warning' | 'critical' | 'offline';
    stress?: number;
}

const TurbineModel: React.FC<TurbineModelProps> = ({ online }) => {
    return (
        <div className="relative w-full h-full flex items-center justify-center overflow-hidden min-h-[220px]">
            <div className="relative w-[300px] h-[350px] scale-[0.65] flex items-center justify-center -my-16">

                {/* Background Glow */}
                <div className={`absolute w-72 h-72 rounded-full transition-opacity duration-700 blur-3xl ${online ? 'bg-emerald-400/20 opacity-100' : 'bg-slate-400/5 opacity-30'}`} />

                <svg
                    viewBox="0 0 300 400"
                    className="w-full h-full"
                >
                    <defs>
                        {/* Blade Gradient */}
                        <linearGradient id="bladeGradient" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#ffffff" />
                            <stop offset="60%" stopColor="#cbd5e1" />
                            <stop offset="100%" stopColor="#94a3b8" />
                        </linearGradient>

                        {/* Tower Gradient */}
                        <linearGradient id="towerGradient" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#334155" />
                            <stop offset="50%" stopColor="#64748b" />
                            <stop offset="100%" stopColor="#334155" />
                        </linearGradient>

                        {/* Glow */}
                        <filter id="glow">
                            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                            <feMerge>
                                <feMergeNode in="coloredBlur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                    </defs>

                    {/* HUD Platform Rings */}
                    <ellipse
                        cx="150"
                        cy="350"
                        rx="80"
                        ry="14"
                        fill="none"
                        stroke={online ? "#10b981" : "#334155"}
                        strokeWidth="2"
                        opacity={online ? "0.7" : "0.3"}
                    />

                    <ellipse
                        cx="150"
                        cy="350"
                        rx="55"
                        ry="9"
                        fill="none"
                        stroke={online ? "#10b981" : "#334155"}
                        strokeWidth="1.5"
                        opacity={online ? "0.5" : "0.2"}
                    />

                    {/* Tower */}
                    <path
                        d="M140 350 L146 120 L154 120 L160 350 Z"
                        fill="url(#towerGradient)"
                    />

                    {/* Rotor Group */}
                    <g
                        style={{
                            transformOrigin: '150px 120px',
                            animation: online ? 'spin 4s linear infinite' : 'none',
                        }}
                    >
                        {/* Blade 1 */}
                        <g transform="translate(150 120) rotate(0)">
                            <path
                                d="M-4 0 C-7 -30 -5 -85 0 -105 C5 -85 7 -30 4 0 Z"
                                fill="url(#bladeGradient)"
                            />
                        </g>

                        {/* Blade 2 */}
                        <g transform="translate(150 120) rotate(120)">
                            <path
                                d="M-4 0 C-7 -30 -5 -85 0 -105 C5 -85 7 -30 4 0 Z"
                                fill="url(#bladeGradient)"
                            />
                        </g>

                        {/* Blade 3 */}
                        <g transform="translate(150 120) rotate(240)">
                            <path
                                d="M-4 0 C-7 -30 -5 -85 0 -105 C5 -85 7 -30 4 0 Z"
                                fill="url(#bladeGradient)"
                            />
                        </g>
                    </g>

                    {/* Center Hub */}
                    <circle
                        cx="150"
                        cy="120"
                        r="16"
                        fill="#02120d"
                        stroke={online ? "#34d399" : "#334155"}
                        strokeWidth="4"
                        filter="url(#glow)"
                    />

                    <circle
                        cx="150"
                        cy="120"
                        r="8"
                        fill={online ? "#6ee7b7" : "#475569"}
                        filter="url(#glow)"
                    />

                    {/* Wind Streaks */}
                    {online && (
                        <>
                            <line
                                x1="210"
                                y1="110"
                                x2="270"
                                y2="95"
                                stroke="#6ee7b7"
                                strokeWidth="2"
                                opacity="0.7"
                            />

                            <line
                                x1="220"
                                y1="130"
                                x2="280"
                                y2="115"
                                stroke="#6ee7b7"
                                strokeWidth="2"
                                opacity="0.5"
                            />
                        </>
                    )}
                </svg>

                <style>{`
          @keyframes spin {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(360deg);
            }
          }
        `}</style>
            </div>
        </div>
    );
};

export default TurbineModel;
