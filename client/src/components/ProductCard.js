import React, { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { Toast } from './Toast';

const categoryColors = {
  Electronics: 'from-violet-500 to-purple-600',
  Clothing: 'from-rose-400 to-pink-600',
  Books: 'from-amber-400 to-orange-500',
};

export function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [toast, setToast] = useState('');

  const handleAddToCart = async () => {
    await addToCart(product.id, 1);
    setToast(`${product.name} added to cart`);
  };

  const dismissToast = useCallback(() => setToast(''), []);

  const gradient = categoryColors[product.category] || 'from-brand-400 to-brand-600';

  return (
    <>
      <article className="card card-hover overflow-hidden group flex flex-col h-full">
        <Link to={`/products/${product.id}`} className="relative block overflow-hidden">
          <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-10 transition-opacity z-10`} />
          <img
            src={product.image}
            alt={product.name}
            className="product-image h-52 group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = `https://picsum.photos/seed/${product.id}/400/300`;
            }}
          />
          <span className="absolute top-3 left-3 badge-brand backdrop-blur-sm">
            {product.category}
          </span>
        </Link>

        <div className="p-5 flex flex-col flex-1">
          <Link to={`/products/${product.id}`}>
            <h3 className="font-bold text-slate-900 group-hover:text-brand-600 transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <p className="text-slate-500 text-sm mt-1 line-clamp-2 flex-1">{product.description}</p>

          <div className="flex items-center justify-between mt-4 mb-3">
            <span className="text-2xl font-extrabold text-slate-900">
              ${product.price}
            </span>
            <span className="flex items-center gap-1 text-sm font-semibold text-amber-500">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
              {product.rating}
            </span>
          </div>

          <p className="text-xs mb-4">
            {product.stock > 0 ? (
              <span className="badge-success">{product.stock} in stock</span>
            ) : (
              <span className="badge-danger">Out of stock</span>
            )}
          </p>

          <div className="flex gap-2 mt-auto">
            <Link to={`/products/${product.id}`} className="btn-secondary flex-1 text-sm py-2.5">
              Details
            </Link>
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="btn-accent flex-1 text-sm py-2.5"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </article>

      <Toast message={toast} onClose={dismissToast} />
    </>
  );
}
