import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';
import { useTheme } from '../hooks/useTheme';
import { sq } from '../constants/sq';

const iconClass = 'h-[21px] w-[21px]';

function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={iconClass} aria-hidden="true">
      <path d="M12 3.5 3 10.6v9.9h6.2v-6h5.6v6H21v-9.9L12 3.5Z" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={iconClass} aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={iconClass} aria-hidden="true">
      <path d="M4 5h2l1.8 9.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H7.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="10" cy="19" r="1.4" />
      <circle cx="17" cy="19" r="1.4" />
    </svg>
  );
}

function OrdersIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={iconClass} aria-hidden="true">
      <path d="M6.2 5.5h11.6a1.6 1.6 0 0 1 1.6 1.6v11.8a1.6 1.6 0 0 1-1.6 1.6H6.2a1.6 1.6 0 0 1-1.6-1.6V7.1a1.6 1.6 0 0 1 1.6-1.6Z" strokeLinejoin="round" />
      <path d="M8.2 9.3h7.6M8.2 12.4h7.6M8.2 15.5h5" strokeLinecap="round" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={iconClass} aria-hidden="true">
      <circle cx="12" cy="8.2" r="3.2" />
      <path d="M5.2 19.2c1.4-2.8 3.8-4.2 6.8-4.2s5.4 1.4 6.8 4.2" strokeLinecap="round" />
    </svg>
  );
}

export function Navbar() {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const { mode, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchText, setSearchText] = useState('');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  const navLinks = useMemo(
    () => [
      { to: '/', label: sq.nav.home || 'Kryefaqja' },
      ...(user ? [{ to: '/dashboard', label: sq.nav.dashboard || 'Profili' }] : []),
      { to: '/products', label: sq.nav.products || 'Produktet' },
      { to: '/cart', label: sq.nav.cart || 'Shporta', badge: cartCount },
      ...(user ? [{ to: '/orders', label: sq.nav.orders || 'Porositë' }] : []),
    ],
    [user, cartCount]
  );

  const mobileBottomNav = [
    { to: '/', label: sq.nav.home || 'Ballina', icon: <HomeIcon /> },
    { to: '/products', label: 'Kategoritë', icon: <MenuIcon /> },
    { to: '/cart', label: sq.nav.cart || 'Shporta', icon: <CartIcon />, badge: cartCount },
    { to: '/orders', label: sq.nav.orders || 'Porositë', icon: <OrdersIcon />, requiresUser: true },
    {
      to: user ? '/dashboard' : '/login',
      label: user ? 'Profili' : 'Kyçu',
      icon: <UserIcon />,
    },
  ].filter((item) => !item.requiresUser || user);

  const submitSearch = (event) => {
    event.preventDefault();
    const q = searchText.trim();
    if (!q) {
      navigate('/products');
      return;
    }
    navigate(`/products?q=${encodeURIComponent(q)}`);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-950/85 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800 shadow-nav">
        <nav className="page-container py-2.5">
          <div className="flex items-center justify-between gap-3">
          <Link to={user ? '/dashboard' : '/'} className="flex items-center gap-2 group">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white text-lg shadow-md group-hover:scale-105 transition-transform">
              G
            </span>
            <span className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight">G-shop</span>
          </Link>

          <form onSubmit={submitSearch} className="flex-1 hidden sm:flex max-w-2xl">
            <div className="relative w-full">
              <input
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder={sq.products.searchPlaceholder || 'Kërko produkte...'}
                className="input-field !py-2.5 !pl-10 !pr-12 text-sm"
                aria-label="Kërko produkte"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">🔎</span>
              <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 btn-primary !px-3 !py-1.5 text-xs">
                Kërko
              </button>
            </div>
          </form>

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
            <button
              type="button"
              onClick={toggleTheme}
              className="btn-secondary text-sm px-3 py-2 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
              aria-label="Ndrysho dritë/errësirë"
            >
              {mode === 'dark' ? '☀️' : '🌙'}
            </button>
            {user ? (
              <>
                <Link to="/dashboard" className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-slate-100 transition-colors">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-100 text-brand-700 font-bold text-sm">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                  <span className="text-sm font-semibold text-slate-700">{user.name.split(' ')[0]}</span>
                </Link>
                <button onClick={handleLogout} className="btn-danger text-sm">{sq.nav.logout}</button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-ghost text-sm">{sq.nav.login}</Link>
                <Link to="/register" className="btn-primary text-sm">{sq.nav.register}</Link>
              </>
            )}
          </div>

          <div className="md:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600"
              aria-label="Ndrysho dritë/errësirë"
            >
              {mode === 'dark' ? '☀️' : '🌙'}
            </button>
          </div>
          </div>

          <form onSubmit={submitSearch} className="mt-2 sm:hidden">
            <div className="relative w-full">
              <input
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder={sq.products.searchPlaceholder || 'Kërko produkte...'}
                className="input-field !py-2.5 !pl-10 !pr-10 text-sm"
                aria-label="Kërko produkte"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">🔎</span>
            </div>
          </form>
        </nav>
      </header>

      <nav className="mobile-bottom-nav md:hidden">
        {mobileBottomNav.map(({ to, label, icon, badge }) => {
          const active = isActive(to);
          return (
            <Link
              key={to}
              to={to}
              className={`mobile-bottom-link ${active ? 'mobile-bottom-link-active' : ''}`}
              aria-label={label}
            >
              <span className="relative leading-none">
                {icon}
                {badge > 0 && (
                  <span className="absolute -top-2 -right-3 min-w-[1rem] h-4 px-1 rounded-full bg-brand-600 text-white text-[10px] font-bold flex items-center justify-center">
                    {badge}
                  </span>
                )}
              </span>
              <span className="text-[11px] font-semibold">{label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
