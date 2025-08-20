import React from 'react';
import { Button } from '@mui/material';
import { useThemeToggle } from '../theme/ThemeContext';

const ThemeToggleButton = () => {
  const { mode, toggleTheme } = useThemeToggle(); // Get current theme mode & toggle function

  return (
    <Button variant="contained" onClick={toggleTheme}>
      Switch to {mode === 'light' ? 'Dark' : 'Light'} Mode
    </Button>
  );
};

export default ThemeToggleButton;
