import React from 'react';
import { motion } from 'framer-motion';
import { Wind, Activity, Shield, Settings, LayoutDashboard, LogOut } from 'lucide-react';

import { useGridStore } from '../../store/gridStore';

interface LayoutProps {
    children: React.ReactNode;
}

const DashboardLayout: React.FC<LayoutProps> = ({ children }) => {
    const { activeTab, setActiveTab } = useGridStore();

    return (
        <div className="min-h-screen bg-background text-white flex overflow-hidden">
            {/* Sidebar */}
            <aside className="w-20 lg:w-64 border-r border-white/5 bg-[#0a0f19]/80 backdrop-blur-3xl flex flex-col items-center lg:items-start py-8 z-20">
                <div className="px-6 mb-12 flex items-center gap-3">
                    <div className="w-10 h-10 bg-accent-primary rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(125,211,252,0.2)]">
                        <Wind className="text-slate-900" size={24} />
                    </div>
                    <h1 className="text-xl font-bold tracking-tight hidden lg:block text-slate-100">
                        AeroFlow <span className="text-accent-primary">OS</span>
                    </h1>
                </div>

                <nav className="flex-1 px-4 w-full space-y-2">
                    <SidebarItem
                        icon={<LayoutDashboard size={20} />}
                        label="Dashboard"
                        active={activeTab === 'dashboard'}
                        onClick={() => setActiveTab('dashboard')}
                    />
                    <SidebarItem
                        icon={<Wind size={20} />}
                        label="Turbines"
                        active={activeTab === 'turbines'}
                        onClick={() => setActiveTab('turbines')}
                    />
                    <SidebarItem
                        icon={<Activity size={20} />}
                        label="Telemetry"
                        active={activeTab === 'telemetry'}
                        onClick={() => setActiveTab('telemetry')}
                    />
                    <SidebarItem
                        icon={<Shield size={20} />}
                        label="Grid Security"
                        active={activeTab === 'security'}
                        onClick={() => setActiveTab('security')}
                    />
                    <SidebarItem
                        icon={<Settings size={20} />}
                        label="System Config"
                        active={activeTab === 'config'}
                        onClick={() => setActiveTab('config')}
                    />
                </nav>

                <div className="px-4 w-full mt-auto">
                    <SidebarItem icon={<LogOut size={20} />} label="Exit System" />
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 relative overflow-y-auto flex flex-col">

                {/* Content Area */}
                <div className="p-8 pb-12 flex-1">
                    {children}
                </div>
            </main>
        </div>
    );
};

const SidebarItem = ({
    icon,
    label,
    active = false,
    onClick
}: {
    icon: React.ReactNode,
    label: string,
    active?: boolean,
    onClick?: () => void
}) => (
    <button
        onClick={onClick}
        className={`
    w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200
    ${active
                ? 'bg-accent-primary/10 text-accent-primary border border-accent-primary/20 bg-glow'
                : 'text-white/40 hover:text-white hover:bg-white/5'}
  `}>
        <span className={active ? 'drop-shadow-[0_0_8px_rgba(14,165,233,0.5)]' : ''}>{icon}</span>
        <span className="text-sm font-medium hidden lg:block">{label}</span>
    </button>
);

export default DashboardLayout;
