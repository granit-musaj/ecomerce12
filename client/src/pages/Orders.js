import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ordersAPI } from '../api';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { ShopLayout } from '../components/ShopLayout';
import { Footer } from '../components/Footer';
import { PageLoader } from '../components/LoadingSkeleton';
import {
  ORDER_STATUS_LABELS,
  ORDER_STATUS_STYLES,
  PAYMENT_METHOD_LABELS,
  PAYMENT_STATUS_LABELS,
} from '../constants/orders';
import { sq } from '../constants/sq';

function OrdersContent({ orders, loading }) {
  if (loading) {
    return <PageLoader text={sq.orders.loading} />;
  }

  if (orders.length === 0) {
    return (
      <div className="empty-state">
        <span className="text-5xl mb-4">📦</span>
        <h2 className="text-xl font-bold text-slate-900">{sq.orders.empty}</h2>
        <p className="text-slate-500 mt-2 mb-6">{sq.orders.emptySub}</p>
        <Link to="/products" className="btn-primary">{sq.common.startShopping}</Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {orders.map(order => (
        <div key={order.id} className="card p-6 sm:p-8 animate-slide-up">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{sq.orders.order}</p>
              <p className="text-lg font-bold text-slate-900 mt-1">#{order.id}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{sq.orders.date}</p>
              <p className="text-sm font-semibold text-slate-800 mt-1">
                {new Date(order.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{sq.orders.status}</p>
              <span className={`inline-block mt-1 badge ${ORDER_STATUS_STYLES[order.status] || ORDER_STATUS_STYLES.pending}`}>
                {ORDER_STATUS_LABELS[order.status] || order.status}
              </span>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{sq.common.total}</p>
              <p className="text-xl font-extrabold text-brand-600 mt-1">${order.totalAmount.toFixed(2)}</p>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-5">
            <p className="text-sm font-semibold text-slate-700 mb-3">{sq.orders.items(order.items.length)}</p>
            <ul className="space-y-1.5 text-sm text-slate-600">
              {order.items.map((item, idx) => (
                <li key={idx} className="flex justify-between">
                  <span>{item.name} × {item.quantity}</span>
                  <span className="font-medium text-slate-800">${(item.price * item.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-4 rounded-xl bg-slate-50 text-sm text-slate-600">
              <p><span className="font-semibold text-slate-800">{sq.orders.shipTo}</span> {order.shippingAddress.fullName}</p>
              <p className="mt-0.5">{order.shippingAddress.address}, {order.shippingAddress.city} {order.shippingAddress.postalCode}</p>
            </div>
            <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-100 text-sm">
              <p className="text-slate-700">
                <span className="font-semibold text-slate-800">{sq.orders.payment}</span>{' '}
                {PAYMENT_METHOD_LABELS[order.paymentMethod] || order.paymentMethod}
              </p>
              <p className="mt-1">
                <span className="font-semibold text-slate-800">{sq.orders.paymentStatus}</span>{' '}
                <span className={order.paymentStatus === 'paid' ? 'text-emerald-600 font-semibold' : 'text-amber-600 font-semibold'}>
                  {PAYMENT_STATUS_LABELS[order.paymentStatus] || order.paymentStatus}
                </span>
              </p>
              {order.sentToPostAt && (
                <p className="mt-1 text-indigo-700 text-xs">
                  📮 Tek posta që nga{' '}
                  {new Date(order.sentToPostAt).toLocaleString('sq-AL', {
                    day: 'numeric',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Orders() {
  const location = useLocation();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    if (location.state?.paymentNote) {
      setSuccessMessage(location.state.paymentNote);
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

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
          title={sq.orders.title}
          subtitle={sq.orders.subtitle}
          stats={[
            { label: sq.nav.orders, value: orders.length, color: 'bg-brand-500' },
            { label: sq.orders.spent, value: `$${totalSpent.toFixed(2)}`, color: 'bg-emerald-500' },
          ]}
        >
          {successMessage && (
            <div className="mb-6 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 px-5 py-4 text-sm font-medium">
              ✓ {successMessage}
            </div>
          )}
          <OrdersContent orders={orders} loading={loading} />
        </ShopLayout>
        <Footer />
      </div>
    </ProtectedRoute>
  );
}
