import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: '📊' },
  { to: '/products', label: 'Products', icon: '🛍️' },
  { to: '/cart', label: 'Cart', icon: '🛒', badgeKey: 'cart' },
  { to: '/orders', label: 'Orders', icon: '📦', badgeKey: 'orders' },
];

export function Sidebar() {
  const location = useLocation();
  const { user } = useAuth();
  const { cartItems } = useCart();

  const isActive = (path) => {
    if (path === '/dashboard') return location.pathname === '/dashboard';
    return location.pathname.startsWith(path);
  };

  return (
    <aside className="hidden lg:flex flex-col w-64 shrink-0">
      <div className="card p-4 sticky top-24">
        {user && (
          <div className="flex items-center gap-3 p-3 mb-4 rounded-xl bg-gradient-to-br from-brand-50 to-indigo-50 border border-brand-100">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white font-bold text-sm">
              {user.name.charAt(0).toUpperCase()}
            </span>
            <div className="min-w-0">
              <p className="font-bold text-slate-900 truncate text-sm">{user.name}</p>
              <p className="text-xs text-slate-500 truncate">{user.email}</p>
            </div>
          </div>
        )}

        <nav className="space-y-1">
          {navItems.map(({ to, label, icon, badgeKey }) => {
            const badge = badgeKey === 'cart' ? cartItems.length : 0;
            return (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  isActive(to)
                    ? 'bg-brand-600 text-white shadow-md shadow-brand-200'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <span className="text-base">{icon}</span>
                <span className="flex-1">{label}</span>
                {badge > 0 && (
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    isActive(to) ? 'bg-white/20 text-white' : 'bg-brand-100 text-brand-700'
                  }`}>
                    {badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="mt-6 pt-6 border-t border-slate-100">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Categories</p>
          <div className="space-y-1">
            {['', 'Electronics', 'Clothing', 'Books'].map((cat) => (
              <Link
                key={cat || 'all'}
                to={cat ? `/products?category=${cat}` : '/products'}
                className="block px-3 py-2 text-sm text-slate-600 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors"
              >
                {cat || 'All Products'}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-6 p-4 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white">
          <p className="text-xs font-semibold opacity-90">Special Offer</p>
          <p className="font-bold text-sm mt-1">Free shipping over $100</p>
          <Link to="/products" className="inline-block mt-3 text-xs font-bold bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg transition-colors">
            Shop now →
          </Link>
        </div>
      </div>
    </aside>
  );
}

export function ShopLayout({ children, title, subtitle, stats }) {
  return (
    <div className="page-container py-6 sm:py-8">
      <div className="flex gap-8">
        <Sidebar />
        <div className="flex-1 min-w-0 space-y-6">
          {(title || stats) && (
            <div className="card p-6 sm:p-8 bg-gradient-to-r from-white via-white to-brand-50/50">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  {title && <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">{title}</h1>}
                  {subtitle && <p className="text-slate-500 mt-1 text-sm sm:text-base">{subtitle}</p>}
                </div>
                {stats && (
                  <div className="flex flex-wrap gap-3">
                    {stats.map(({ label, value, color }) => (
                      <div key={label} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-100 shadow-sm">
                        <span className={`h-2 w-2 rounded-full ${color}`} />
                        <span className="text-xs text-slate-500">{label}</span>
                        <span className="text-sm font-bold text-slate-900">{value}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
          {children}
        </div>
      </div>
    </div>
  );
}
