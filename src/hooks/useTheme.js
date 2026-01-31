import { useEffect } from 'react';
import { DEVELOPER_THEME } from '../themeConfig';

export const useTheme = () => {
  useEffect(() => {
    const root = document.documentElement;
    
    // Injecting the developer's choices into global CSS variables
    root.style.setProperty('--ems-primary', DEVELOPER_THEME.primary);
    root.style.setProperty('--ems-bg', DEVELOPER_THEME.background);
    root.style.setProperty('--ems-card', DEVELOPER_THEME.cardBg);
    root.style.setProperty('--ems-text', DEVELOPER_THEME.textMain);
    
  }, []); // Only runs once when the app loads

  return DEVELOPER_THEME; // Returns the object to be used by Charts
};