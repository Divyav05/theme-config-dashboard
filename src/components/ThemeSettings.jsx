import React from 'react';

const ThemeSettings = ({ theme, setTheme }) => {
  return (
    <div className="flex items-center gap-4 bg-white p-3 rounded-lg shadow-sm border mb-6">
      <div className="flex items-center gap-2">
        <label className="text-xs font-bold text-gray-500 uppercase">Primary Theme:</label>
        <input 
          type="color" 
          value={theme.primary} 
          onChange={(e) => setTheme({ ...theme, primary: e.target.value })}
          className="w-8 h-8 cursor-pointer rounded border-none"
        />
      </div>
      <div className="h-6 w-px bg-gray-200 mx-2"></div>
      <div className="flex items-center gap-2">
        <label className="text-xs font-bold text-gray-500 uppercase">Background:</label>
        <input 
          type="color" 
          value={theme.bg} 
          onChange={(e) => setTheme({ ...theme, bg: e.target.value })}
          className="w-8 h-8 cursor-pointer rounded border-none"
        />
      </div>
    </div>
  );
};

export default ThemeSettings;