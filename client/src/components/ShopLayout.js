import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';
import { MAIN_CATEGORIES, categoryQuery } from '../constants/categories';
import { sq } from '../constants/sq';

const navItems = [
  { to: '/dashboard', label: sq.nav.dashboard, icon: '📊' },
  { to: '/products', label: sq.nav.products, icon: '🛍️' },
  { to: '/wishlist', label: sq.nav.wishlist, icon: '💖', badgeKey: 'wishlist' },
  { to: '/cart', label: sq.nav.cart, icon: '🛒', badgeKey: 'cart' },
  { to: '/orders', label: sq.nav.orders, icon: '📦', badgeKey: 'orders' },
];

export function Sidebar() {
  const location = useLocation();
  const { user } = useAuth();
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  const isActive = (path) => {
    if (path === '/dashboard') return location.pathname === '/dashboard';
    return location.pathname.startsWith(path);
  };

  return (
    <aside className="hidden lg:flex flex-col w-64 shrink-0">
      <div className="card p-4 sticky top-24">
        {user && (
          <div className="flex items-center gap-3 p-3 mb-4 rounded-xl bg-gradient-to-br from-brand-50 to-indigo-50 border border-brand-100 dark:from-slate-900 dark:to-slate-900 dark:border-slate-700">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white font-bold text-sm">
              {user.name.charAt(0).toUpperCase()}
            </span>
            <div className="min-w-0">
              <p className="font-bold text-slate-900 dark:text-white truncate text-sm">{user.name}</p>
              <p className="text-xs text-slate-500 dark:text-slate-300 truncate">{user.email}</p>
            </div>
          </div>
        )}

        <nav className="space-y-1">
          {navItems.map(({ to, label, icon, badgeKey }) => {
            const badge = badgeKey === 'cart' ? cartCount : badgeKey === 'wishlist' ? wishlistCount : 0;
            return (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  isActive(to)
                    ? 'bg-brand-600 text-white shadow-md shadow-brand-200'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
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

        <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-700">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">{sq.shopLayout.categories}</p>
          <div className="space-y-1 max-h-64 overflow-y-auto pr-1">
            <Link
              to="/products"
              className="block px-3 py-2 text-sm text-slate-600 dark:text-slate-300 hover:text-brand-600 hover:bg-brand-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
            >
              {sq.shopLayout.allProducts}
            </Link>
            {MAIN_CATEGORIES.map(({ name, icon }) => (
              <Link
                key={name}
                to={`/products?category=${categoryQuery(name)}`}
                className="flex items-center gap-2 px-3 py-2 text-sm text-slate-600 dark:text-slate-300 hover:text-brand-600 hover:bg-brand-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
              >
                <span className="shrink-0">{icon}</span>
                <span className="line-clamp-2 leading-snug">{name}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-6 p-4 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white">
          <p className="text-xs font-semibold opacity-90">{sq.shopLayout.specialOffer}</p>
          <p className="font-bold text-sm mt-1">{sq.shopLayout.freeShippingOffer}</p>
          <Link to="/products" className="inline-block mt-3 text-xs font-bold bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg transition-colors">
            {sq.shopLayout.shopNow}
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
            <div className="card p-6 sm:p-8 bg-gradient-to-r from-white via-white to-brand-50/50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  {title && <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">{title}</h1>}
                  {subtitle && <p className="text-slate-500 dark:text-slate-300 mt-1 text-sm sm:text-base">{subtitle}</p>}
                </div>
                {stats && (
                  <div className="flex flex-wrap gap-3">
                    {stats.map(({ label, value, color }) => (
                      <div key={label} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-700 shadow-sm">
                        <span className={`h-2 w-2 rounded-full ${color}`} />
                        <span className="text-xs text-slate-500 dark:text-slate-300">{label}</span>
                        <span className="text-sm font-bold text-slate-900 dark:text-white">{value}</span>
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
