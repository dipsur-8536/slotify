import React from 'react';
import { motion } from 'framer-motion';
import useDarkMode from '../hooks/useDarkMode';
import Navigation from '../components/Navigation';

const MainLayout = ({ children, onNavigate, currentPage, onLogout }) => {
  const [darkMode] = useDarkMode();

  return (
    <div className={darkMode ? 'dark' : ''} style={{
      backgroundColor: darkMode ? '#0f172a' : '#ffffff',
      color: darkMode ? '#ffffff' : '#000000',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Navigation */}
      <Navigation onNavigate={onNavigate} currentPage={currentPage} onLogout={onLogout} />

      <main style={{ flex: 1 }}>
        {children}
      </main>
    </div>
  );
};

export default MainLayout;