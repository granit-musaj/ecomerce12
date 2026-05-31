import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ordersAPI } from '../api';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { ShopLayout } from '../components/ShopLayout';
import { Footer } from '../components/Footer';
import { PageLoader } from '../components/LoadingSkeleton';

const statusStyles = {
  pending: 'bg-amber-100 text-amber-700',
  shipped: 'bg-blue-100 text-blue-700',
  delivered: 'bg-emerald-100 text-emerald-700',
  cancelled: 'bg-red-100 text-red-700',
};

function OrdersContent({ orders, loading }) {
  if (loading) {
    return <PageLoader text="Loading orders..." />;
  }

  if (orders.length === 0) {
    return (
      <div className="empty-state">
        <span className="text-5xl mb-4">📦</span>
        <h2 className="text-xl font-bold text-slate-900">No orders yet</h2>
        <p className="text-slate-500 mt-2 mb-6">Start shopping to see your orders here</p>
        <Link to="/products" className="btn-primary">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {orders.map(order => (
        <div key={order.id} className="card p-6 sm:p-8 animate-slide-up">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Order</p>
              <p className="text-lg font-bold text-slate-900 mt-1">#{order.id}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Date</p>
              <p className="text-sm font-semibold text-slate-800 mt-1">
                {new Date(order.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</p>
              <span className={`inline-block mt-1 badge ${statusStyles[order.status] || statusStyles.pending}`}>
                {order.status}
              </span>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total</p>
              <p className="text-xl font-extrabold text-brand-600 mt-1">${order.totalAmount.toFixed(2)}</p>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-5">
            <p className="text-sm font-semibold text-slate-700 mb-3">Items ({order.items.length})</p>
            <ul className="space-y-1.5 text-sm text-slate-600">
              {order.items.map((item, idx) => (
                <li key={idx} className="flex justify-between">
                  <span>{item.name} × {item.quantity}</span>
                  <span className="font-medium text-slate-800">${(item.price * item.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 p-4 rounded-xl bg-slate-50 text-sm text-slate-600">
            <p><span className="font-semibold text-slate-800">Ship to:</span> {order.shippingAddress.fullName}</p>
            <p className="mt-0.5">{order.shippingAddress.address}, {order.shippingAddress.city} {order.shippingAddress.postalCode}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await ordersAPI.getMyOrders();
        setOrders(response.data.orders);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const totalSpent = orders.reduce((s, o) => s + o.totalAmount, 0);

  return (
    <ProtectedRoute>
      <div className="animate-fade-in">
        <ShopLayout
          title="My Orders"
          subtitle="Track and manage your purchases"
          stats={[
            { label: 'Orders', value: orders.length, color: 'bg-brand-500' },
            { label: 'Spent', value: `$${totalSpent.toFixed(2)}`, color: 'bg-emerald-500' },
          ]}
        >
          <OrdersContent orders={orders} loading={loading} />
        </ShopLayout>
        <Footer />
      </div>
    </ProtectedRoute>
  );
}
