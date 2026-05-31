import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';
import { ordersAPI, productsAPI } from '../api';
import { ProductCard } from '../components/ProductCard';
import { ShopLayout } from '../components/ShopLayout';
import { Footer } from '../components/Footer';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { PageLoader } from '../components/LoadingSkeleton';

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
  const { cartItems } = useCart();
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

  const statusStyles = {
    pending: 'badge bg-amber-100 text-amber-700',
    shipped: 'badge bg-blue-100 text-blue-700',
    delivered: 'badge bg-emerald-100 text-emerald-700',
    cancelled: 'badge bg-red-100 text-red-700',
  };

  if (loading) {
    return (
      <ProtectedRoute>
        <PageLoader text="Loading dashboard..." />
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="animate-fade-in">
        <ShopLayout
          title={`Welcome back, ${user?.name?.split(' ')[0] || 'Shopper'}! 👋`}
          subtitle="Here's what's happening with your store today"
          stats={[
            { label: 'Products', value: totalProducts, color: 'bg-brand-500' },
            { label: 'Cart', value: validCartItems.length, color: 'bg-emerald-500' },
            { label: 'Orders', value: orders.length, color: 'bg-amber-500' },
          ]}
        >
          {/* Stats grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <StatCard icon="🛒" label="Cart Items" value={validCartItems.length} sub={`$${cartTotal.toFixed(2)} total`} color="border-l-emerald-500" to="/cart" />
            <StatCard icon="📦" label="Total Orders" value={orders.length} sub={`${pendingOrders} pending`} color="border-l-brand-500" to="/orders" />
            <StatCard icon="💰" label="Total Spent" value={`$${totalSpent.toFixed(2)}`} sub="Lifetime value" color="border-l-violet-500" />
            <StatCard icon="🏷️" label="Catalog" value={totalProducts} sub="Available products" color="border-l-amber-500" to="/products" />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Recent orders */}
            <div className="xl:col-span-2 card p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-bold text-slate-900">Recent Orders</h2>
                <Link to="/orders" className="text-sm font-semibold text-brand-600 hover:text-brand-700">View all →</Link>
              </div>
              {recentOrders.length === 0 ? (
                <div className="text-center py-10 rounded-xl bg-slate-50">
                  <span className="text-4xl">📭</span>
                  <p className="text-slate-500 mt-3 text-sm">No orders yet</p>
                  <Link to="/products" className="btn-primary text-sm mt-4 inline-flex">Start Shopping</Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {recentOrders.map(order => (
                    <div key={order.id} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors">
                      <div>
                        <p className="font-bold text-slate-900">Order #{order.id}</p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {new Date(order.createdAt).toLocaleDateString()} · {order.items.length} items
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-brand-600">${order.totalAmount.toFixed(2)}</p>
                        <span className={statusStyles[order.status] || statusStyles.pending}>{order.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quick actions + cart preview */}
            <div className="space-y-6">
              <div className="card p-6">
                <h2 className="text-lg font-bold text-slate-900 mb-4">Quick Actions</h2>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { to: '/products', icon: '🛍️', label: 'Browse' },
                    { to: '/cart', icon: '🛒', label: 'Cart' },
                    { to: '/checkout', icon: '💳', label: 'Checkout' },
                    { to: '/orders', icon: '📋', label: 'Orders' },
                  ].map(({ to, icon, label }) => (
                    <Link key={to} to={to} className="flex flex-col items-center gap-2 p-4 rounded-xl bg-slate-50 hover:bg-brand-50 hover:text-brand-700 transition-all text-center group">
                      <span className="text-2xl group-hover:scale-110 transition-transform">{icon}</span>
                      <span className="text-xs font-semibold text-slate-700 group-hover:text-brand-700">{label}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="card p-6 bg-gradient-to-br from-brand-600 to-indigo-700 text-white">
                <h2 className="font-bold mb-2">Your Cart</h2>
                <p className="text-indigo-100 text-sm">{validCartItems.length} item{validCartItems.length !== 1 ? 's' : ''} · ${cartTotal.toFixed(2)}</p>
                {validCartItems.slice(0, 2).map(item => (
                  <p key={item.productId} className="text-xs text-indigo-200 mt-2 truncate">{item.product.name} × {item.quantity}</p>
                ))}
                <Link to="/cart" className="btn bg-white text-brand-700 w-full mt-4 py-2.5 text-sm font-bold hover:bg-indigo-50">
                  View Cart
                </Link>
              </div>
            </div>
          </div>

          {/* Activity + featured */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="card p-6">
              <h2 className="text-lg font-bold text-slate-900 mb-4">Store Activity</h2>
              <div className="space-y-4">
                {[
                  { icon: '✅', text: 'Secure checkout enabled', time: 'Always active' },
                  { icon: '🚚', text: 'Free shipping on orders $100+', time: 'Promotion' },
                  { icon: '🏷️', text: `${totalProducts} products in catalog`, time: 'Live now' },
                  { icon: '⭐', text: 'Top rated: Electronics', time: 'Trending' },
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
                <h2 className="text-lg font-bold text-slate-900">Recommended for You</h2>
                <Link to="/products" className="text-sm font-semibold text-brand-600">See all →</Link>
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
