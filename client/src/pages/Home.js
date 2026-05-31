import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productsAPI } from '../api';
import { ProductCard } from '../components/ProductCard';
import { Footer } from '../components/Footer';
import { ProductGridSkeleton } from '../components/LoadingSkeleton';

const categories = [
  { name: 'Electronics', icon: '💻', desc: 'Latest tech & gadgets', color: 'from-violet-500 to-purple-700' },
  { name: 'Clothing', icon: '👕', desc: 'Style for every season', color: 'from-rose-400 to-pink-600' },
  { name: 'Books', icon: '📚', desc: 'Learn & grow', color: 'from-amber-400 to-orange-500' },
];

export function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const response = await productsAPI.getAll({ limit: 6 });
        setFeaturedProducts(response.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeaturedProducts();
  }, []);

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-600 via-brand-700 to-indigo-900" />
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,.15) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,.1) 0%, transparent 40%)',
        }} />
        <div className="page-container relative py-20 sm:py-28 lg:py-32">
          <div className="max-w-2xl">
            <span className="inline-block badge bg-white/20 text-white backdrop-blur-sm mb-6 border border-white/20">
              New Collection 2024
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
              Discover products you'll love
            </h1>
            <p className="text-lg sm:text-xl text-indigo-100 mt-5 leading-relaxed">
              Premium quality, unbeatable prices. Shop electronics, fashion, and books — all in one place.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link to="/products" className="btn bg-white text-brand-700 px-8 py-3.5 hover:bg-indigo-50 shadow-lg hover:shadow-xl font-bold">
                Start Shopping
              </Link>
              <Link to="/register" className="btn border-2 border-white/40 text-white px-8 py-3.5 hover:bg-white/10 backdrop-blur-sm">
                Create Account
              </Link>
            </div>
          </div>
          <div className="hidden lg:grid grid-cols-3 gap-6 mt-16 max-w-lg ml-auto absolute right-8 top-1/2 -translate-y-1/2">
            {[
              { label: 'Products', value: '15+' },
              { label: 'Categories', value: '3' },
              { label: 'Free Shipping', value: '$10' },
            ].map(stat => (
              <div key={stat.label} className="card bg-white/10 backdrop-blur-md border-white/20 p-4 text-center text-white">
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-xs text-indigo-200 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="page-section page-container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="section-title">Featured Products</h2>
            <p className="section-subtitle">Hand-picked items just for you</p>
          </div>
          <Link to="/products" className="btn-secondary text-sm self-start sm:self-auto">
            View all →
          </Link>
        </div>
        {loading ? (
          <ProductGridSkeleton count={6} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Categories */}
      <section className="page-section bg-white border-y border-slate-200/80">
        <div className="page-container">
          <div className="text-center mb-10">
            <h2 className="section-title">Shop by Category</h2>
            <p className="section-subtitle">Browse our curated collections</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {categories.map(({ name, icon, desc, color }) => (
              <Link
                key={name}
                to={`/products?category=${name}`}
                className="group card card-hover p-8 text-center overflow-hidden relative"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-5 transition-opacity`} />
                <span className="text-4xl mb-4 block group-hover:scale-110 transition-transform">{icon}</span>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-brand-600 transition-colors">{name}</h3>
                <p className="text-slate-500 text-sm mt-2">{desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="page-section page-container">
        <div className="card bg-gradient-to-r from-brand-600 to-indigo-700 p-8 sm:p-12 text-center text-white overflow-hidden relative">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
          <div className="relative">
            <h2 className="text-2xl sm:text-3xl font-bold">Ready to shop smarter?</h2>
            <p className="text-indigo-100 mt-3 max-w-md mx-auto">Join thousands of happy customers. Sign up today and start your journey.</p>
            <Link to="/register" className="btn bg-white text-brand-700 mt-6 px-8 py-3 hover:bg-indigo-50 font-bold">
              Get Started Free
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
