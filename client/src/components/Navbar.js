import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';

export function Navbar() {
  const { user, logout } = useAuth();
  const { cartItems } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  const navLinks = [
    ...(user ? [{ to: '/dashboard', label: 'Dashboard' }] : []),
    { to: '/products', label: 'Products' },
    { to: '/cart', label: 'Cart', badge: cartItems.length },
    ...(user ? [{ to: '/orders', label: 'Orders' }] : []),
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-slate-200/80 shadow-nav">
      <nav className="page-container">
        <div className="flex h-16 items-center justify-between">
          <Link to={user ? '/dashboard' : '/'} className="flex items-center gap-2 group">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white text-lg shadow-md group-hover:scale-105 transition-transform">
              E
            </span>
            <span className="text-xl font-bold text-slate-900 tracking-tight">E-Shop</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ to, label, badge }) => (
              <Link
                key={to}
                to={to}
                className={`nav-link relative ${isActive(to) ? 'nav-link-active' : ''}`}
              >
                {label}
                {badge > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-brand-600 px-1 text-[10px] font-bold text-white">
                    {badge}
                  </span>
                )}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                <Link to="/dashboard" className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-slate-100 transition-colors">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-100 text-brand-700 font-bold text-sm">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                  <span className="text-sm font-semibold text-slate-700">{user.name.split(' ')[0]}</span>
                </Link>
                <button onClick={handleLogout} className="btn-danger text-sm">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-ghost text-sm">Login</Link>
                <Link to="/register" className="btn-primary text-sm">Register</Link>
              </>
            )}
          </div>

          <button
            type="button"
            className="md:hidden flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-slate-100 py-4 animate-fade-in">
            <div className="flex flex-col gap-1">
              {navLinks.map(({ to, label, badge }) => (
                <Link key={to} to={to} onClick={() => setMenuOpen(false)} className={`nav-link flex justify-between ${isActive(to) ? 'nav-link-active' : ''}`}>
                  {label}
                  {badge > 0 && <span className="badge-brand">{badge}</span>}
                </Link>
              ))}
              <div className="mt-3 pt-3 border-t border-slate-100 flex flex-col gap-2">
                {user ? (
                  <>
                    <p className="px-3 text-sm text-slate-500">Signed in as {user.name}</p>
                    <button onClick={handleLogout} className="btn-danger w-full">Logout</button>
                  </>
                ) : (
                  <>
                    <Link to="/login" onClick={() => setMenuOpen(false)} className="btn-secondary w-full">Login</Link>
                    <Link to="/register" onClick={() => setMenuOpen(false)} className="btn-primary w-full">Register</Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
