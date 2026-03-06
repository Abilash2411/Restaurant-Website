import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  FiGrid, FiList, FiCalendar, FiMessageSquare,
  FiLogOut, FiMenu, FiX, FiExternalLink
} from 'react-icons/fi';

const AdminLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const navItems = [
    { to: '/admin', icon: FiGrid, label: 'Dashboard' },
    { to: '/admin/menu', icon: FiList, label: 'Menu Management' },
    { to: '/admin/reservations', icon: FiCalendar, label: 'Reservations' },
    { to: '/admin/messages', icon: FiMessageSquare, label: 'Messages' },
  ];

  const isActive = (path) => location.pathname === path;

  const Sidebar = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-6 py-8 border-b border-dark-700">
        <div className="flex flex-col leading-none">
          <span className="font-display text-xl text-gold tracking-wider">Maison</span>
          <span className="font-display text-xs text-cream/40 tracking-[0.3em] -mt-1">ÉLARA</span>
        </div>
        <p className="font-body font-light text-xs tracking-widest uppercase text-cream/30 mt-3">Admin Portal</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {navItems.map(({ to, icon: Icon, label }) => (
          <Link
            key={to}
            to={to}
            onClick={() => setSidebarOpen(false)}
            className={`flex items-center gap-3 px-4 py-3 font-body font-light text-sm tracking-wider
              transition-all duration-300 group ${
              isActive(to)
                ? 'bg-gold/10 text-gold border-l-2 border-gold'
                : 'text-cream/50 hover:text-cream hover:bg-dark-700 border-l-2 border-transparent'
            }`}
          >
            <Icon size={16} />
            {label}
          </Link>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-4 py-6 border-t border-dark-700 space-y-2">
        <Link
          to="/"
          target="_blank"
          className="flex items-center gap-3 px-4 py-3 text-cream/30 hover:text-cream/60
            font-body font-light text-sm tracking-wider transition-colors"
        >
          <FiExternalLink size={16} />
          View Website
        </Link>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-cream/30 hover:text-red-400
            font-body font-light text-sm tracking-wider transition-colors"
        >
          <FiLogOut size={16} />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-dark-900 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-dark-800 border-r border-dark-700 fixed h-full z-40">
        <Sidebar />
      </aside>

      {/* Mobile Sidebar */}
      <div className={`lg:hidden fixed inset-0 z-50 transition-all duration-300 ${
        sidebarOpen ? 'visible' : 'invisible'
      }`}>
        <div
          className={`absolute inset-0 bg-dark-900/80 transition-opacity duration-300 ${
            sidebarOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setSidebarOpen(false)}
        />
        <aside className={`absolute left-0 top-0 bottom-0 w-72 bg-dark-800 border-r border-dark-700
          transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <Sidebar />
        </aside>
      </div>

      {/* Main Content */}
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        {/* Top Bar */}
        <header className="bg-dark-800 border-b border-dark-700 px-6 py-4 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden text-cream/50 hover:text-cream transition-colors"
              onClick={() => setSidebarOpen(true)}
            >
              <FiMenu size={20} />
            </button>
            <div>
              <h1 className="font-body font-medium text-cream text-sm">
                {navItems.find(n => isActive(n.to))?.label || 'Admin'}
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="font-body font-light text-xs text-cream/40">{user?.email}</p>
              <p className="font-body font-medium tracking-widest text-xs uppercase text-gold/70">Admin</p>
            </div>
            <div className="w-8 h-8 bg-gold/20 border border-gold/30 flex items-center justify-center">
              <span className="font-body font-medium text-xs text-gold uppercase">
                {user?.email?.[0] || 'A'}
              </span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
