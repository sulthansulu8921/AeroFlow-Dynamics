import React from 'react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer, LineChart, Line
} from 'recharts';
import { useGridStore } from '../../store/gridStore';

const TelemetryCharts: React.FC = () => {
    const history = useGridStore((state) => state.history);

    // Format data for Recharts (limit to last 60 points for 60s of data)
    const chartData = history.slice(-120).map((point, index) => ({
        name: index,
        power: point.totalOutputMW,
        stability: point.gridStability,
        stress: point.averageStress,
    }));

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Power Output Chart */}
            <div className="glass-panel p-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-6 flex justify-between items-center">
                    Total Power Generation
                    <span className="text-accent-primary font-mono lowercase">megawatts (MW)</span>
                </h3>
                <div className="h-[250px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData}>
                            <defs>
                                <linearGradient id="colorPower" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#7dd3fc" stopOpacity={0.2} />
                                    <stop offset="95%" stopColor="#7dd3fc" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                            <XAxis dataKey="name" hide />
                            <YAxis
                                stroke="#ffffff40"
                                fontSize={10}
                                tickFormatter={(val) => `${val}MW`}
                                domain={[0, 30]}
                            />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#0a0f19', borderColor: '#ffffff08', borderRadius: '8px' }}
                                itemStyle={{ color: '#7dd3fc' }}
                                labelStyle={{ display: 'none' }}
                            />
                            <Area
                                type="monotone"
                                dataKey="power"
                                stroke="#7dd3fc"
                                fillOpacity={1}
                                fill="url(#colorPower)"
                                strokeWidth={2}
                                animationDuration={0}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Grid Stability Chart */}
            <div className="glass-panel p-6">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-white/40">Grid Stability &amp; Stress</h3>
                    <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-white/40">
                        <span className="flex items-center gap-1.5"><span className="w-4 h-0.5 bg-accent-success inline-block rounded-full" />Stability</span>
                        <span className="flex items-center gap-1.5"><span className="w-4 border-t border-dashed border-accent-warning inline-block" />Stress</span>
                    </div>
                </div>
                <div className="h-[250px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                            <XAxis dataKey="name" hide />
                            <YAxis
                                stroke="#ffffff40"
                                fontSize={10}
                                tickFormatter={(val) => `${val}%`}
                                domain={[0, 100]}
                            />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#0a0f19', borderColor: '#ffffff08', borderRadius: '8px' }}
                                labelStyle={{ display: 'none' }}
                            />
                            <Line
                                type="monotone"
                                dataKey="stability"
                                stroke="#6ee7b7"
                                strokeWidth={2}
                                dot={false}
                                animationDuration={0}
                            />
                            <Line
                                type="monotone"
                                dataKey="stress"
                                stroke="#fcd34d"
                                strokeWidth={2}
                                strokeDasharray="5 5"
                                dot={false}
                                animationDuration={0}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default TelemetryCharts;
