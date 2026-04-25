// src/pages/Dashboard/DashboardLayout.jsx
import React from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const navItems = [
  { to: '/dashboard/my-bookings', label: 'My Bookings', icon: '📅' },
  { to: '/dashboard/profile', label: 'Profile', icon: '👤' },
  { to: '/dashboard/providers', label: 'Provider Dashboard', icon: '🔧' },
];

export default function DashboardLayout() {
  const { user, logout, bookings } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Dashboard top bar */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link to="/" className="flex items-center gap-2">
                <div className="w-7 h-7 bg-primary-500 rounded-lg flex items-center justify-center text-white font-bold text-xs">S</div>
                <span className="font-display font-bold text-sm text-dark-100 hidden sm:block">Servico<span className="text-primary-500">.xyz</span></span>
              </Link>
              <span className="text-gray-300">/</span>
              <span className="text-sm font-semibold text-gray-700">Dashboard</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2">
                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 font-bold text-sm">
                  {user?.name?.[0]?.toUpperCase() || 'U'}
                </div>
                <span className="text-sm text-gray-700 font-medium">Hi, {user?.name || 'User'}</span>
              </div>
              <Link to="/services" className="hidden sm:block text-xs text-primary-500 font-semibold hover:text-primary-700 transition-colors px-3 py-1.5 border border-primary-200 rounded-lg hover:bg-primary-50">
                + Book Service
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-700 transition-colors"
              >
                🚪 Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex flex-col lg:flex-row gap-6">

          {/* Sidebar */}
          <aside className="w-full lg:w-56 flex-shrink-0">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden sticky top-20">
              {/* User card */}
              <div className="bg-gradient-to-br from-primary-500 to-orange-400 p-5 text-white">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-white font-bold text-xl mb-3">
                  {user?.name?.[0]?.toUpperCase() || 'U'}
                </div>
                <div className="font-semibold text-sm">{user?.name || 'User'}</div>
                <div className="text-primary-100 text-xs mt-0.5 truncate">{user?.email || ''}</div>
                <div className="mt-2 text-xs bg-white/20 rounded-lg px-2 py-1 inline-block">
                  {bookings?.length || 0} booking{bookings?.length !== 1 ? 's' : ''}
                </div>
              </div>
              {/* Nav links */}
              <div className="p-2">
                {navItems.map((item) => {
                  const isActive = location.pathname === item.to || (item.to === '/dashboard/my-bookings' && location.pathname === '/dashboard');
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all mb-0.5 ${
                        isActive
                          ? 'bg-primary-50 text-primary-600 font-semibold'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'
                      }`}
                    >
                      <span>{item.icon}</span>
                      {item.label}
                    </Link>
                  );
                })}
                <div className="border-t border-gray-100 mt-2 pt-2">
                  <Link
                    to="/services"
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-600 hover:bg-gray-50 transition-all"
                  >
                    <span>🔍</span> Browse Services
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-red-500 hover:bg-red-50 transition-all"
                  >
                    <span>🚪</span> Logout
                  </button>
                </div>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <main className="flex-1 min-w-0">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
