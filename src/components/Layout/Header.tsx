import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="header">
      <div>
        <strong>Commodities Management</strong>
      </div>
      <div className="header-right">
        <span style={{ fontSize: '0.85rem' }}>
          {user?.email} ({user?.role})
        </span>
        <button className="button" onClick={toggleTheme}>
          {theme === 'light' ? 'Dark mode' : 'Light mode'}
        </button>
        <button className="button" onClick={logout}>
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;
