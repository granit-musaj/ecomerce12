import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { CartItem } from '../components/CartItem';
import { ShopLayout } from '../components/ShopLayout';
import { Footer } from '../components/Footer';

function CartSkeleton() {
  return (
    <div className="space-y-4">
      {[1, 2].map(i => (
        <div key={i} className="card p-5 flex gap-4 animate-pulse">
          <div className="w-24 h-24 rounded-xl bg-slate-200 shrink-0" />
          <div className="flex-1 space-y-3">
            <div className="h-5 bg-slate-200 rounded w-1/2" />
            <div className="h-4 bg-slate-200 rounded w-1/4" />
            <div className="h-8 bg-slate-200 rounded w-32" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function Cart() {
  const { cartItems, loading, initialized } = useCart();
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const validItems = cartItems.filter(item => item?.product);
  const subtotal = validItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = subtotal > 0 ? 10 : 0;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;
  const isLoading = authLoading || (user && !initialized) || (user && loading && validItems.length === 0);

  if (!authLoading && !user) {
    return (
      <div className="animate-fade-in">
        <div className="empty-state page-container my-16">
          <span className="text-5xl mb-4">🛒</span>
          <h2 className="text-2xl font-bold text-slate-900">Sign in to view your cart</h2>
          <p className="text-slate-500 mt-2 mb-6">Your saved items will appear here</p>
          <Link to="/login" className="btn-primary">Login</Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <ShopLayout
        title="Shopping Cart"
        subtitle={isLoading ? 'Loading your items...' : `${validItems.length} item${validItems.length !== 1 ? 's' : ''} ready for checkout`}
        stats={[
          { label: 'Items', value: validItems.length, color: 'bg-brand-500' },
          { label: 'Subtotal', value: `$${subtotal.toFixed(2)}`, color: 'bg-violet-500' },
          { label: 'Total', value: `$${total.toFixed(2)}`, color: 'bg-emerald-500' },
        ]}
      >
        {isLoading ? (
          <CartSkeleton />
        ) : validItems.length === 0 ? (
          <div className="empty-state">
            <span className="text-5xl mb-4">🛍️</span>
            <h2 className="text-xl font-bold text-slate-900">Your cart is empty</h2>
            <p className="text-slate-500 mt-2 mb-6">Add some products to get started</p>
            <Link to="/products" className="btn-primary">Continue Shopping</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            <div className="lg:col-span-2 space-y-4">
              {validItems.map(item => (
                <CartItem key={item.productId} item={item} />
              ))}
            </div>
            <div className="summary-card lg:sticky lg:top-24">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Order Summary</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-slate-900">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Shipping</span>
                  <span className="font-semibold text-slate-900">${shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Tax (10%)</span>
                  <span className="font-semibold text-slate-900">${tax.toFixed(2)}</span>
                </div>
              </div>
              <div className="flex justify-between items-center mt-6 pt-6 border-t border-slate-200">
                <span className="text-lg font-bold text-slate-900">Total</span>
                <span className="text-2xl font-extrabold text-brand-600">${total.toFixed(2)}</span>
              </div>
              <button onClick={() => navigate('/checkout')} className="btn-accent w-full py-3.5 mt-6">
                Proceed to Checkout
              </button>
              <Link to="/products" className="btn-secondary w-full py-3.5 mt-3 block text-center">
                Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </ShopLayout>
      <Footer />
    </div>
  );
}
