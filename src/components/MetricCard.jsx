// src/components/MetricCard.jsx
import React from 'react';

const MetricCard = ({ title, value, unit, icon: Icon }) => {
  return (
    /* bg-white, border, and rounded-xl make it look like a card */
    <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex justify-between items-center">
      <div>
        <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">{title}</p>
        <div className="flex items-baseline gap-1 mt-1">
          <span className="text-2xl font-bold text-gray-800">{value}</span>
          <span className="text-sm text-gray-500 font-medium ml-1">{unit}</span>
        </div>
        <p className="text-[10px] text-gray-400 mt-2">This month</p>
      </div>
      
      {/* Icon Circle */}
      <div 
        className="w-12 h-12 rounded-full flex items-center justify-center bg-gray-50 border border-gray-100"
        style={{ color: 'var(--ems-primary)' }}
      >
        <Icon size={22} />
      </div>
    </div>
  );
};

export default MetricCard;