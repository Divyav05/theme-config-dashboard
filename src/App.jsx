// src/App.jsx
import React from 'react';
import { useTheme } from './hooks/useTheme';
import MetricCard from './components/MetricCard';
import { EnergyChart } from './components/EnergyChart';
import { Zap, Droplets, Flame, Wind } from 'lucide-react';

function App() {
  const theme = useTheme();

  return (
    <div className="min-h-screen bg-gray-100 p-6 lg:p-10">
      <div className="max-w-[1400px] mx-auto">
        
        {/* KPI Row - Fixed 4 columns to stop them from stretching */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <MetricCard title="Electricity" value="3,928" unit="kW" icon={Zap} />
          <MetricCard title="Water" value="629" unit="L" icon={Droplets} />
          <MetricCard title="Gas" value="208" unit="m³" icon={Flame} />
          <MetricCard title="Air Quality" value="98" unit="%" icon={Wind} />
        </div>

        {/* Chart Row - Split 2:1 ratio */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Line Chart - 2/3 width */}
          <div className="lg:col-span-2 bg-white p-6 rounded-xl border shadow-sm">
            <h2 className="font-bold text-gray-700 mb-4">Average office temperature</h2>
            {/* FIXED HEIGHT CONTAINER: This stops the "huge" stretch */}
            <div className="h-[300px] w-full">
              <EnergyChart type="line" primaryColor={theme.primary} />
            </div>
          </div>

          {/* Polar/Pie Chart - 1/3 width */}
          <div className="lg:col-span-1 bg-white p-6 rounded-xl border shadow-sm">
            <h2 className="font-bold text-gray-700 mb-4">Usage by Day</h2>
            <div className="h-[300px] w-full">
              <EnergyChart type="polar" primaryColor={theme.primary} />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;