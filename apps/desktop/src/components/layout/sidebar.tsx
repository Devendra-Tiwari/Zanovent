import React from 'react';
import { Settings } from 'lucide-react';
import './Sidebar.css';
import { NAV_ITEMS } from '../../constants/navigation';
import { Page } from '../../types/page.ts';

interface SidebarProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
  onOpenSettings: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  currentPage, 
  onPageChange, 
  onOpenSettings 
}) => {
  return (
    <aside className="sidebar">
      <ul className="nav-list">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <li
              key={item.id}
              className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => onPageChange(item.id)}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </li>
          );
        })}
      </ul>
      <div className="sidebar-spacer" />
      <ul className="nav-list">
        <li className="nav-item" onClick={onOpenSettings}>
          <Settings size={18} />
          <span>Settings</span>
        </li>
      </ul>
    </aside>
  );
};