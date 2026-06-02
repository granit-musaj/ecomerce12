import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';
import { ordersAPI, productsAPI } from '../api';
import { ProductCard } from '../components/ProductCard';
import { ShopLayout } from '../components/ShopLayout';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { PageLoader } from '../components/LoadingSkeleton';
import { ORDER_STATUS_LABELS, ORDER_STATUS_STYLES } from '../constants/orders';
import { Footer } from '../components/Footer';
import { sq } from '../constants/sq';

function StatCard({ icon, label, value, sub, color, to }) {
  const content = (
    <div className={`card p-5 card-hover border-l-4 ${color}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{label}</p>
          <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">{value}</p>
          {sub && <p className="text-xs text-slate-500 mt-1">{sub}</p>}
        </div>
        <span className="text-2xl">{icon}</span>
      </div>
    </div>
  );
  return to ? <Link to={to}>{content}</Link> : content;
}

export function Dashboard() {
  const { user } = useAuth();
  const { cartItems, cartCount } = useCart();
  const [orders, setOrders] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [totalProducts, setTotalProducts] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [ordersRes, productsRes, featuredRes] = await Promise.all([
          ordersAPI.getMyOrders(),
          productsAPI.getAll({ limit: 1 }),
          productsAPI.getAll({ limit: 4 }),
        ]);
        setOrders(ordersRes.data.orders);
        setTotalProducts(productsRes.data.total);
        setFeatured(featuredRes.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const validCartItems = cartItems.filter(i => i?.product);
  const cartTotal = validCartItems.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const totalSpent = orders.reduce((s, o) => s + o.totalAmount, 0);
  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const recentOrders = orders.slice(0, 4);

  if (loading) {
    return (
      <ProtectedRoute>
        <PageLoader text={sq.dashboard.loading} />
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="animate-fade-in">
        <ShopLayout
          title={sq.dashboard.welcome(user?.name?.split(' ')[0] || 'Blerës')}
          subtitle={sq.dashboard.subtitle}
          stats={[
            { label: sq.nav.products, value: totalProducts, color: 'bg-brand-500' },
            { label: sq.nav.cart, value: cartCount, color: 'bg-emerald-500' },
            { label: sq.nav.orders, value: orders.length, color: 'bg-amber-500' },
          ]}
        >
          {/* Stats grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <StatCard icon="🛒" label={sq.dashboard.cartItems} value={cartCount} sub={`$${cartTotal.toFixed(2)} ${sq.common.total.toLowerCase()}`} color="border-l-emerald-500" to="/cart" />
            <StatCard icon="📦" label={sq.dashboard.totalOrders} value={orders.length} sub={sq.dashboard.pending(pendingOrders)} color="border-l-brand-500" to="/orders" />
            <StatCard icon="💰" label={sq.dashboard.totalSpent} value={`$${totalSpent.toFixed(2)}`} sub={sq.dashboard.lifetime} color="border-l-violet-500" />
            <StatCard icon="🏷️" label={sq.dashboard.catalog} value={totalProducts} sub={sq.dashboard.availableProducts} color="border-l-amber-500" to="/products" />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Recent orders */}
            <div className="xl:col-span-2 card p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-bold text-slate-900">{sq.dashboard.recentOrders}</h2>
                <Link to="/orders" className="text-sm font-semibold text-brand-600 hover:text-brand-700">{sq.common.viewAll}</Link>
              </div>
              {recentOrders.length === 0 ? (
                <div className="text-center py-10 rounded-xl bg-slate-50">
                  <span className="text-4xl">📭</span>
                  <p className="text-slate-500 mt-3 text-sm">{sq.dashboard.noOrders}</p>
                  <Link to="/products" className="btn-primary text-sm mt-4 inline-flex">{sq.common.startShopping}</Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {recentOrders.map(order => (
                    <div key={order.id} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors">
                      <div>
                        <p className="font-bold text-slate-900">{sq.dashboard.orderNum(order.id)}</p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {sq.dashboard.orderMeta(
                            new Date(order.createdAt).toLocaleDateString('sq-AL'),
                            order.items.length
                          )}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-brand-600">${order.totalAmount.toFixed(2)}</p>
                        <span className={`badge ${ORDER_STATUS_STYLES[order.status] || ORDER_STATUS_STYLES.pending}`}>
                          {ORDER_STATUS_LABELS[order.status] || order.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quick actions + cart preview */}
            <div className="space-y-6">
              <div className="card p-6">
                <h2 className="text-lg font-bold text-slate-900 mb-4">{sq.dashboard.quickActions}</h2>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { to: '/products', icon: '🛍️', label: sq.dashboard.browse },
                    { to: '/cart', icon: '🛒', label: sq.nav.cart },
                    { to: '/checkout', icon: '💳', label: 'Pagesa' },
                    { to: '/orders', icon: '📋', label: sq.nav.orders },
                  ].map(({ to, icon, label }) => (
                    <Link key={to} to={to} className="flex flex-col items-center gap-2 p-4 rounded-xl bg-slate-50 hover:bg-brand-50 hover:text-brand-700 transition-all text-center group">
                      <span className="text-2xl group-hover:scale-110 transition-transform">{icon}</span>
                      <span className="text-xs font-semibold text-slate-700 group-hover:text-brand-700">{label}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="card p-6 bg-gradient-to-br from-brand-600 to-indigo-700 text-white">
                <h2 className="font-bold mb-2">{sq.dashboard.yourCart}</h2>
                <p className="text-indigo-100 text-sm">{cartCount} {cartCount === 1 ? sq.common.item : sq.common.itemsPlural} · ${cartTotal.toFixed(2)}</p>
                {validCartItems.slice(0, 2).map(item => (
                  <p key={item.productId} className="text-xs text-indigo-200 mt-2 truncate">{item.product.name} × {item.quantity}</p>
                ))}
                <Link to="/cart" className="btn bg-white text-brand-700 w-full mt-4 py-2.5 text-sm font-bold hover:bg-indigo-50">
                  {sq.dashboard.viewCart}
                </Link>
              </div>
            </div>
          </div>

          {/* Activity + featured */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="card p-6">
              <h2 className="text-lg font-bold text-slate-900 mb-4">{sq.dashboard.storeActivity}</h2>
              <div className="space-y-4">
                {[
                  { icon: '✅', text: sq.dashboard.activity1, time: sq.dashboard.activity1time },
                  { icon: '🚚', text: sq.dashboard.activity2, time: sq.dashboard.activity2time },
                  { icon: '🏷️', text: sq.dashboard.activity3(totalProducts), time: sq.dashboard.activity3time },
                  { icon: '⭐', text: sq.dashboard.activity4, time: sq.dashboard.activity4time },
                ].map((item, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <span className="text-lg">{item.icon}</span>
                    <div>
                      <p className="text-sm font-medium text-slate-800">{item.text}</p>
                      <p className="text-xs text-slate-400">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-slate-900">{sq.dashboard.recommended}</h2>
                <Link to="/products" className="text-sm font-semibold text-brand-600">{sq.dashboard.seeAll}</Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {featured.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </div>
        </ShopLayout>
        <Footer />
      </div>
    </ProtectedRoute>
  );
}
