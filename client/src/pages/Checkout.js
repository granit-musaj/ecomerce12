import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { ordersAPI, productsAPI } from '../api';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { PAYMENT_OPTIONS } from '../constants/orders';
import { Footer } from '../components/Footer';
import { sq } from '../constants/sq';

export function Checkout() {
  const { cartItems, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    address: '',
    city: '',
    postalCode: '',
    country: sq.checkout.defaultCountry,
    paymentMethod: 'credit-card'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const orderItems = await Promise.all(
        cartItems.map(async (item) => {
          const product = await productsAPI.getById(item.productId);
          return {
            productId: item.productId,
            quantity: item.quantity,
            price: product.data.price,
            name: product.data.name
          };
        })
      );

      const response = await ordersAPI.create({
        items: orderItems,
        shippingAddress: {
          fullName: formData.fullName,
          address: formData.address,
          city: formData.city,
          postalCode: formData.postalCode,
          country: formData.country
        },
        paymentMethod: formData.paymentMethod
      });
      await clearCart();
      navigate('/orders', {
        state: {
          orderSuccess: true,
          paymentNote: response.data.paymentNote,
        },
      });
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const shipping = 10;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  return (
    <ProtectedRoute>
      <div className="animate-fade-in">
        <div className="bg-white border-b border-slate-200/80">
          <div className="page-container py-8 sm:py-10">
            <h1 className="section-title">{sq.checkout.title}</h1>
            <p className="section-subtitle">{sq.checkout.subtitle}</p>
          </div>
        </div>

        <div className="page-container page-section">
          {!user && (
            <div className="mb-6 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 px-5 py-4 text-sm font-medium">
              Ju lutemi hyni për të vazhduar me pagesën.
            </div>
          )}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3">
              <form onSubmit={handleSubmit} className="card p-6 sm:p-8 space-y-6">
                {error && (
                  <div className="rounded-xl bg-red-50 border border-red-200 text-red-700 px-4 py-3 text-sm font-medium">
                    {error}
                  </div>
                )}

                <div>
                  <h2 className="text-lg font-bold text-slate-900 mb-4">{sq.checkout.shippingAddress}</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">{sq.checkout.fullName}</label>
                      <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} className="input-field" required />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">{sq.checkout.address}</label>
                      <input type="text" name="address" value={formData.address} onChange={handleChange} className="input-field" required />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1.5">{sq.checkout.city}</label>
                        <input type="text" name="city" value={formData.city} onChange={handleChange} className="input-field" required />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1.5">{sq.checkout.postalCode}</label>
                        <input type="text" name="postalCode" value={formData.postalCode} onChange={handleChange} className="input-field" required />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">{sq.checkout.country}</label>
                      <input type="text" name="country" value={formData.country} onChange={handleChange} className="input-field" />
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-lg font-bold text-slate-900 mb-4">{sq.checkout.paymentMethod}</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {PAYMENT_OPTIONS.map(({ value, label, icon, description, online }) => (
                      <label
                        key={value}
                        className={`flex flex-col gap-2 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                          formData.paymentMethod === value
                            ? 'border-brand-500 bg-brand-50'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="paymentMethod"
                            value={value}
                            checked={formData.paymentMethod === value}
                            onChange={handleChange}
                            className="sr-only"
                          />
                          <span className="text-xl">{icon}</span>
                          <span className="text-sm font-semibold text-slate-800">{label}</span>
                        </div>
                        {description && (
                          <p className="text-xs text-slate-500 pl-0.5">{description}</p>
                        )}
                        {online && formData.paymentMethod === value && (
                          <p className="text-xs text-brand-600 font-medium">
                            Pagesa konfirmohet menjëherë → porosia shkon tek posta
                          </p>
                        )}
                      </label>
                    ))}
                  </div>
                  {formData.paymentMethod === 'cash-on-delivery' && (
                    <p className="mt-3 text-sm text-slate-600 rounded-xl bg-slate-50 border border-slate-200 px-4 py-3">
                      📮 Porosia do të dërgohet <strong>automatikisht tek posta</strong>. Pagesën e bëni me
                      para në dorë kur merrni paketën.
                    </p>
                  )}
                </div>

                <button type="submit" disabled={loading} className="btn-accent w-full py-4 text-base">
                  {loading ? sq.checkout.confirming : sq.checkout.confirmOrder(total.toFixed(2))}
                </button>
              </form>
            </div>

            <div className="lg:col-span-2">
              <div className="summary-card">
                <h2 className="text-xl font-bold text-slate-900 mb-6">{sq.checkout.orderSummary}</h2>
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {cartItems.map(item => (
                    <div key={item.productId} className="flex justify-between text-sm gap-4">
                      <span className="text-slate-600 truncate">{item.product.name} × {item.quantity}</span>
                      <span className="font-semibold text-slate-900 shrink-0">${(item.product.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="space-y-2 mt-6 pt-6 border-t border-slate-200 text-sm">
                  <div className="flex justify-between text-slate-600"><span>{sq.common.subtotal}</span><span>${subtotal.toFixed(2)}</span></div>
                  <div className="flex justify-between text-slate-600"><span>{sq.common.shipping}</span><span>${shipping.toFixed(2)}</span></div>
                  <div className="flex justify-between text-slate-600"><span>{sq.common.tax}</span><span>${tax.toFixed(2)}</span></div>
                </div>
                <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-200">
                  <span className="font-bold text-slate-900">{sq.common.total}</span>
                  <span className="text-2xl font-extrabold text-brand-600">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </ProtectedRoute>
  );
}
