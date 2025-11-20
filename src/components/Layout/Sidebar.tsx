import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types/auth';

interface MenuItem {
  label: string;
  path: string;
  allowedRoles: UserRole[];
}

const menuItems: MenuItem[] = [
  {
    label: 'Dashboard',
    path: '/',
    allowedRoles: ['MANAGER'], // Store keeper cannot see
  },
  {
    label: 'Products',
    path: '/products',
    allowedRoles: ['MANAGER', 'STORE_KEEPER'],
  },
];

const Sidebar: React.FC = () => {
  const { user } = useAuth();

  if (!user) return null;

  const visibleItems = menuItems.filter((item) =>
    item.allowedRoles.includes(user.role)
  );

  return (
    <aside className="sidebar">
      <div className="sidebar-title">Commodities</div>
      {visibleItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `sidebar-link ${isActive ? 'active' : ''}`
          }
        >
          {item.label}
        </NavLink>
      ))}
    </aside>
  );
};

export default Sidebar;
