import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Book, Disc, Clapperboard, Presentation, Settings } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  const navItems = [
    { path: '/', icon: LayoutDashboard, label: '儀表板' },
    { path: '/books', icon: Book, label: '我的書櫃' },
    { path: '/music', icon: Disc, label: '音樂室' },
    { path: '/cinema', icon: Clapperboard, label: '影視廳' },
    { path: '/showcase', icon: Presentation, label: '展示牆' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo-icon">MV</div>
        <h2>MediaVault</h2>
      </div>
      
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink 
            key={item.path} 
            to={item.path}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <NavLink to="/settings" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <Settings size={20} />
          <span>設定</span>
        </NavLink>
      </div>
    </aside>
  );
};

export default Sidebar;
