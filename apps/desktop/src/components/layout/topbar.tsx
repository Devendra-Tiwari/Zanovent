import React from 'react';
import './TopBar.css';

export const TopBar: React.FC = () => {
  return (
    <div className="top-bar">
      <div className="top-bar-logo">
        <span role="img" aria-label="logo">🧠</span>
        <span>Zanovent</span>
      </div>
      
      <div className="top-bar-drag-region" data-tauri-drag-region>
        {/* Window title can go here */}
      </div>

      <div className="top-bar-actions">
        {/* Reserved for window controls (minimize/maximize/close) */}
      </div>
    </div>
  );
};