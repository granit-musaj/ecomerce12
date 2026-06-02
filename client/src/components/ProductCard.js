import React, { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';
import { Toast } from './Toast';
import { CATEGORY_COLORS } from '../constants/categories';
import { placeholderImage } from '../utils/productPlaceholder';
import { sq } from '../constants/sq';

const categoryColors = CATEGORY_COLORS;

export function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { isFavorite, toggleWishlist } = useWishlist();
  const [toast, setToast] = useState('');

  const handleAddToCart = async () => {
    try {
      await addToCart(product.id, 1);
      setToast(sq.products.addedToCart(product.name));
    } catch (err) {
      setToast(err.message || sq.products.couldNotAdd);
    }
  };

  const dismissToast = useCallback(() => setToast(''), []);

  const gradient = categoryColors[product.category] || 'from-brand-400 to-brand-600';
  const favorite = isFavorite(product.id);

  return (
    <>
      <article className="card card-hover overflow-hidden group flex flex-col h-full">
        <Link to={`/products/${product.id}`} className="relative block overflow-hidden bg-white">
          <div
            className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-5 transition-opacity z-10 pointer-events-none`}
          />
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="product-image h-52 group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = placeholderImage(product.name, product.id);
            }}
          />
          <span className="absolute top-3 left-3 badge-brand backdrop-blur-sm max-w-[85%] truncate">
            {product.subcategory || product.category}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product.id);
            }}
            className={`absolute top-3 right-3 rounded-full w-9 h-9 flex items-center justify-center shadow-md transition ${
              favorite ? 'bg-rose-500 text-white' : 'bg-white/90 text-slate-500 hover:text-rose-500'
            }`}
            aria-label={favorite ? sq.products.removeFromWishlist : sq.products.addToWishlist}
          >
            {favorite ? '♥' : '♡'}
          </button>
        </Link>

        <div className="p-3 sm:p-5 flex flex-col flex-1">
          <Link to={`/products/${product.id}`}>
            <h3 className="font-bold text-slate-900 group-hover:text-brand-600 transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          {product.brand && (
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 mt-1">{product.brand}</p>
          )}
          <p className="text-slate-500 text-sm mt-1 line-clamp-2 flex-1">{product.description}</p>

          <div className="flex items-center justify-between mt-4 mb-3">
            <div>
              <span className="text-2xl font-extrabold text-slate-900">${product.price}</span>
              {product.oldPrice && (
                <p className="text-xs text-slate-400 line-through">${product.oldPrice}</p>
              )}
            </div>
            <span className="flex items-center gap-1 text-sm font-semibold text-amber-500">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
              {product.rating}
            </span>
          </div>
          {product.discount > 0 && (
            <p className="text-xs text-rose-600 font-semibold mb-3">{sq.products.discount}: -{product.discount}%</p>
          )}

          <p className="text-xs mb-4">
            {product.stock > 0 ? (
              <span className="badge-success">{product.stock} {sq.common.inStock}</span>
            ) : (
              <span className="badge-danger">{sq.common.outOfStock}</span>
            )}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-auto">
            <Link to={`/products/${product.id}`} className="btn-secondary w-full text-xs sm:text-sm py-2.5 px-2 sm:px-4">
              {sq.common.details}
            </Link>
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="btn-accent w-full text-xs sm:text-sm py-2.5 px-2 sm:px-4"
            >
              {sq.products.addToCart}
            </button>
          </div>
        </div>
      </article>

      <Toast message={toast} onClose={dismissToast} />
    </>
  );
}
