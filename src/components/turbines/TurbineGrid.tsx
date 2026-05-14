import React from 'react';
import { useGridStore } from '../../store/gridStore';
import TurbineCard from './TurbineCard';

const TurbineGrid: React.FC = React.memo(() => {
    const turbines = useGridStore((state) => state.turbines);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {turbines.map((turbine) => (
                <TurbineCard key={turbine.id} turbine={turbine} />
            ))}
        </div>
    );
});

export default TurbineGrid;
