import { useEffect } from 'react';
import DashboardLayout from './components/layout/DashboardLayout';
import GlobalControls from './components/controls/GlobalControls';
import TelemetryCharts from './components/charts/TelemetryCharts';
import TurbineGrid from './components/turbines/TurbineGrid';
import AtmosphericPanel from './components/telemetry/AtmosphericPanel';
import EnergyFlowDiagram from './components/grid/EnergyFlowDiagram';
import { startSimulation, stopSimulation } from './engine/simulation';
import { useGridStore } from './store/gridStore';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, ShieldAlert } from 'lucide-react';
import SystemConfig from './components/config/SystemConfig';


function App() {
  const { turbines, activeTab } = useGridStore();

  useEffect(() => {
    startSimulation();
    return () => stopSimulation();
  }, []);

  const criticalTurbines = turbines.filter(t => t.health === 'critical');

  return (
    <DashboardLayout>
      <div className="max-w-[1600px] mx-auto">
        {/* Banner Alert */}
        <AnimatePresence>
          {criticalTurbines.length > 0 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-accent-danger/10 border border-accent-danger/20 rounded-xl p-4 mb-8 flex items-center gap-4 overflow-hidden"
            >
              <div className="w-10 h-10 bg-accent-danger/20 rounded-lg flex items-center justify-center">
                <AlertCircle className="text-accent-danger animate-pulse" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-accent-danger uppercase tracking-wider">Critical System Alert</h4>
                <p className="text-xs text-white/60">
                  Multiple turbines experiencing high mechanical stress. Structure failure imminent in
                  <span className="font-mono ml-1 font-bold">
                    {criticalTurbines.map(t => t.id).join(', ')}
                  </span>.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <GlobalControls />
              <EnergyFlowDiagram />
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                <div className="xl:col-span-2">
                  <TelemetryCharts />
                  <div className="mb-6 flex justify-between items-center">
                    <h2 className="text-lg font-bold uppercase tracking-widest text-white/40">Grid Visualization</h2>
                    <div className="flex gap-4">
                      <div className="flex items-center gap-2 text-[10px] text-white/40 uppercase font-bold tracking-widest">
                        <div className="w-2 h-2 rounded-full bg-accent-success" /> Optimal
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-white/40 uppercase font-bold tracking-widest">
                        <div className="w-2 h-2 rounded-full bg-accent-warning" /> Warning
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-white/40 uppercase font-bold tracking-widest">
                        <div className="w-2 h-2 rounded-full bg-accent-danger" /> Critical
                      </div>
                    </div>
                  </div>
                  <TurbineGrid />
                </div>

                <div className="space-y-8">
                  <EventLogs />
                  <AtmosphericPanel />
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'turbines' && (
            <motion.div
              key="turbines"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="text-2xl font-bold mb-8">Turbine Fleet Management</h2>
              <EnergyFlowDiagram />
              <TurbineGrid />
            </motion.div>
          )}

          {activeTab === 'telemetry' && (
            <motion.div
              key="telemetry"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="text-2xl font-bold mb-8">Advanced System Telemetry</h2>
              <TelemetryCharts />
            </motion.div>
          )}

          {activeTab === 'security' && (
            <motion.div
              key="security"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="glass-panel p-12 flex flex-col items-center justify-center text-center"
            >
              <ShieldAlert size={64} className="text-accent-primary mb-6" />
              <h2 className="text-2xl font-bold mb-2">Grid Security Protocol</h2>
              <p className="text-white/40 max-w-md">The encryption keys and firewall systems are currently operational. No unauthorized intrusion attempts detected in the last 24 hours.</p>
            </motion.div>
          )}
          {activeTab === 'config' && (
            <motion.div
              key="config"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="text-2xl font-bold mb-8">Core System Configuration</h2>
              <SystemConfig />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
}

const EventLogs = () => {
  const turbines = useGridStore((state) => state.turbines);

  const logs = turbines
    .filter(t => t.health !== 'optimal')
    .map(t => ({
      id: t.id,
      msg: t.health === 'critical' ? 'CRITICAL STRESS DETECTED' : 'Warning: Thermal Limit approaching',
      type: t.health,
      time: new Date().toLocaleTimeString()
    }));

  return (
    <div className="glass-panel p-6 h-[400px] flex flex-col">
      <h3 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-6">Real-time Event Log</h3>
      <div className="flex-1 overflow-y-auto space-y-3">
        {logs.length === 0 ? (
          <div className="h-full flex items-center justify-center text-white/20 text-xs italic">
            No system anomalies detected
          </div>
        ) : (
          logs.map((log, i) => (
            <div key={i} className="flex gap-3 text-xs border-l-2 border-white/5 pl-3 py-1">
              <span className="text-white/20 font-mono">{log.time}</span>
              <span className={`font-bold ${log.type === 'critical' ? 'text-accent-danger' : 'text-accent-warning'}`}>
                [{log.id}]
              </span>
              <span className="text-white/60">{log.msg}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default App;
