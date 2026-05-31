import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productsAPI } from '../api';
import { useCart } from '../hooks/useCart';
import { Footer } from '../components/Footer';
import { PageLoader } from '../components/LoadingSkeleton';
import { Toast } from '../components/Toast';

export function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState('');
  const { addToCart } = useCart();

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
    await addToCart(product.id, quantity);
    setToast(`${quantity}x ${product.name} added to cart`);
  };

  const dismissToast = useCallback(() => setToast(''), []);

  if (loading) return <PageLoader text="Loading product..." />;
  if (!product) {
    return (
      <div className="empty-state page-container my-16">
        <span className="text-5xl mb-4">😕</span>
        <h2 className="text-xl font-bold">Product not found</h2>
        <Link to="/products" className="btn-primary mt-6">Back to Products</Link>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="page-container page-section">
        <Link to="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700 mb-8 group">
          <span className="group-hover:-translate-x-1 transition-transform">←</span> Back to Products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="card overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="product-image w-full aspect-square lg:aspect-auto lg:h-[480px]"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `https://picsum.photos/seed/${product.id}/600/600`;
              }}
            />
          </div>

          <div className="flex flex-col">
            <span className="badge-brand self-start mb-3">{product.category}</span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">{product.name}</h1>
            <p className="text-slate-500 text-lg mt-4 leading-relaxed">{product.description}</p>

            <div className="flex items-center gap-4 mt-6">
              <span className="text-4xl font-extrabold text-slate-900">${product.price}</span>
              <span className="flex items-center gap-1 text-amber-500 font-semibold">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                {product.rating}
              </span>
            </div>

            <div className="flex flex-wrap gap-3 mt-4">
              {product.stock > 0 ? (
                <span className="badge-success">{product.stock} available</span>
              ) : (
                <span className="badge-danger">Out of stock</span>
              )}
            </div>

            <div className="mt-8 p-5 rounded-2xl bg-slate-50 border border-slate-100">
              <label className="block text-sm font-semibold text-slate-700 mb-2">Quantity</label>
              <select
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value))}
                className="select-field max-w-[120px]"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                  <option key={num} value={num}>{num}</option>
                ))}
              </select>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="btn-accent w-full py-4 text-lg mt-6 shadow-lg hover:shadow-xl"
            >
              Add to Cart — ${(product.price * quantity).toFixed(2)}
            </button>
          </div>
        </div>

        <div className="mt-16 card p-6 sm:p-8">
          <h2 className="text-xl font-bold text-slate-900 mb-6">Customer Reviews</h2>
          {product.reviews.length === 0 ? (
            <p className="text-slate-500 text-center py-8">No reviews yet. Be the first to review!</p>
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
