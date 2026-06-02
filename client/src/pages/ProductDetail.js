import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productsAPI } from '../api';
import { useCart } from '../hooks/useCart';
import { PageLoader } from '../components/LoadingSkeleton';
import { Toast } from '../components/Toast';
import { ProductImageGallery } from '../components/ProductImageGallery';
import { Footer } from '../components/Footer';
import { useWishlist } from '../hooks/useWishlist';
import { sq } from '../constants/sq';

export function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState('');
  const { addToCart } = useCart();
  const { isFavorite, toggleWishlist } = useWishlist();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await productsAPI.getById(id);
        setProduct(response.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    try {
      await addToCart(product.id, quantity);
      setToast(sq.productDetail.added(quantity, product.name));
    } catch (err) {
      setToast(err.message || sq.products.couldNotAdd);
    }
  };

  const dismissToast = useCallback(() => setToast(''), []);

  if (loading) return <PageLoader text={sq.productDetail.loading} />;
  if (!product) {
    return (
      <div className="empty-state page-container my-16">
        <span className="text-5xl mb-4">😕</span>
        <h2 className="text-xl font-bold">{sq.productDetail.notFound}</h2>
        <Link to="/products" className="btn-primary mt-6">{sq.productDetail.back}</Link>
      </div>
    );
  }

  return (
    <div className="animate-fade-in bg-white dark:bg-slate-950">
      <div className="page-container pt-3 pb-6 sm:py-6">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700 mb-3 sm:mb-6 group"
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span> {sq.productDetail.back}
        </Link>

        <article className="overflow-hidden">
          <ProductImageGallery product={product} embedded />

          <div className="px-1 sm:px-2 pt-4 sm:pt-6 max-w-3xl">
            <div className="flex flex-wrap gap-2 mb-2">
              <span className="badge-brand">{product.category}</span>
              {product.subcategory && (
                <span className="badge bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">{product.subcategory}</span>
              )}
              {product.brand && (
                <span className="badge bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">{product.brand}</span>
              )}
            </div>

            <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-snug">
              {product.name}
            </h1>

            <p className="text-xs font-bold text-slate-700 dark:text-slate-300 underline underline-offset-2 mt-3">
              Vlerëso
            </p>
            <ul className="list-disc list-inside text-xs sm:text-sm text-slate-700 dark:text-slate-300 space-y-1 mt-2">
              <li>Garancioni: 1 vit</li>
              <li>Kodi: {String(product.id).padStart(6, '0')}app</li>
            </ul>

            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-4 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-4">
              {product.description}
            </p>

            <div className="flex items-start justify-between gap-4 mt-5 pt-2">
              <div className="min-w-0">
                {product.oldPrice && <p className="text-sm text-slate-400 line-through">${product.oldPrice}</p>}
                <span className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white leading-none">
                  ${product.price}
                </span>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Përfshirë TVSH-në</p>
              </div>
              {product.discount > 0 && (
                <span className="inline-flex items-center rounded-lg bg-orange-50 px-2.5 py-1 text-sm font-bold text-orange-600">
                  -{product.discount}%
                </span>
              )}
            </div>

            <div className="flex items-center gap-3 mt-3">
              <span className="flex items-center gap-1 text-amber-500 font-semibold text-sm">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                {product.rating}
              </span>
              {product.stock > 0 ? (
                <span className="badge-success text-xs">{product.stock} {sq.common.available}</span>
              ) : (
                <span className="badge-danger text-xs">{sq.common.outOfStock}</span>
              )}
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800">
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">{sq.common.quantity}</label>
              <select
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value, 10))}
                className="select-field max-w-[120px] !py-2.5"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                  <option key={num} value={num}>{num}</option>
                ))}
              </select>
            </div>

            <div className="sticky bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-30 -mx-1 sm:mx-0 mt-5 pt-3 pb-2 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-t border-slate-100 dark:border-slate-800 md:static md:bg-transparent md:border-0 md:backdrop-blur-none md:pb-0">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="btn w-full py-3.5 text-base font-bold bg-orange-500 hover:bg-orange-600 text-white rounded-xl shadow-md disabled:opacity-50"
              >
                BLI TANI — ${(product.price * quantity).toFixed(2)}
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className="btn-secondary w-full py-3 text-sm mt-2"
              >
                {isFavorite(product.id) ? sq.products.removeFromWishlist : sq.products.addToWishlist}
              </button>
            </div>
          </div>
        </article>

        <div className="mt-16 card p-6 sm:p-8">
          <h2 className="text-xl font-bold text-slate-900 mb-6">{sq.productDetail.reviews}</h2>
          {product.reviews.length === 0 ? (
            <p className="text-slate-500 text-center py-8">{sq.productDetail.noReviews}</p>
          ) : (
            <div className="space-y-6">
              {product.reviews.map((review, idx) => (
                <div key={idx} className="border-b border-slate-100 pb-6 last:border-0 last:pb-0">
                  <p className="font-semibold text-slate-900">{review.author}</p>
                  <p className="text-amber-500 text-sm mt-1">★ {review.rating}</p>
                  <p className="text-slate-600 mt-2">{review.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
      <Toast message={toast} onClose={dismissToast} />
    </div>
  );
}
