import React from 'react';
import { useCart } from '../hooks/useCart';
import { sq } from '../constants/sq';

export function CartItem({ item }) {
  const { updateItemQuantity, removeFromCart } = useCart();

  const handleQuantityChange = (e) => {
    const quantity = parseInt(e.target.value);
    if (quantity > 0) {
      updateItemQuantity(item.productId, quantity);
    }
  };

  return (
    <div className="card flex flex-col sm:flex-row gap-4 p-4 sm:p-5 animate-fade-in">
      <img
        src={item.product.image}
        alt={item.product.name}
        className="w-full sm:w-24 h-32 sm:h-24 object-cover rounded-xl bg-slate-100 shrink-0"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = `https://picsum.photos/seed/${item.productId}/200/200`;
        }}
      />
      <div className="flex-1 min-w-0">
        <h3 className="font-bold text-slate-900 truncate">{item.product.name}</h3>
        <p className="text-slate-500 text-sm mt-0.5">${item.product.price} {sq.common.each}</p>
        <div className="flex flex-wrap items-center gap-3 mt-3">
          <select
            value={item.quantity}
            onChange={handleQuantityChange}
            className="select-field w-auto py-2 text-sm"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
              <option key={num} value={num}>{num}</option>
            ))}
          </select>
          <button
            onClick={() => removeFromCart(item.productId)}
            className="btn-danger text-sm py-2"
          >
            {sq.common.remove}
          </button>
        </div>
      </div>
      <div className="sm:text-right flex sm:flex-col justify-between sm:justify-center">
        <p className="font-bold text-lg text-brand-600">
          ${(item.product.price * item.quantity).toFixed(2)}
        </p>
      </div>
    </div>
  );
}
