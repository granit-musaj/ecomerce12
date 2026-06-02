import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productsAPI } from '../api';
import { ProductCard } from '../components/ProductCard';
import { Footer } from '../components/Footer';
import { PartnerBrands } from '../components/PartnerBrands';
import { ProductGridSkeleton } from '../components/LoadingSkeleton';
import { MAIN_CATEGORIES, categoryQuery } from '../constants/categories';
import { sq } from '../constants/sq';

export function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [totalProducts, setTotalProducts] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const response = await productsAPI.getAll({ limit: 6 });
        setFeaturedProducts(response.data.data);
        const top = await productsAPI.getAll({ sort: 'rating', order: 'desc', limit: 4 });
        setTopProducts(top.data.data);
        setTotalProducts(response.data.total);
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
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-600 via-brand-700 to-indigo-900" />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 50%, rgba(255,255,255,.15) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,.1) 0%, transparent 40%)',
          }}
        />
        <div className="page-container relative py-20 sm:py-28 lg:py-32">
          <div className="max-w-2xl">
            <span className="inline-block badge bg-white/20 text-white backdrop-blur-sm mb-6 border border-white/20">
              {sq.home.badge}
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
              {sq.home.title}
            </h1>
            <p className="text-lg sm:text-xl text-indigo-100 mt-5 leading-relaxed">
              {sq.home.subtitle}
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                to="/products"
                className="btn bg-white text-brand-700 px-8 py-3.5 hover:bg-indigo-50 shadow-lg hover:shadow-xl font-bold"
              >
                {sq.home.startShopping}
              </Link>
              <Link
                to="/register"
                className="btn border-2 border-white/40 text-white px-8 py-3.5 hover:bg-white/10 backdrop-blur-sm"
              >
                {sq.home.createAccount}
              </Link>
            </div>
          </div>
          <div className="hidden lg:grid grid-cols-3 gap-6 mt-16 max-w-lg ml-auto absolute right-8 top-1/2 -translate-y-1/2">
            {[
              { label: sq.home.productsCount, value: `${totalProducts || '70'}+` },
              { label: sq.home.categoriesCount, value: String(MAIN_CATEGORIES.length) },
              { label: sq.home.freeShipping, value: sq.home.freeShippingVal },
            ].map((stat) => (
              <div
                key={stat.label}
                className="card bg-white/10 backdrop-blur-md border-white/20 p-4 text-center text-white"
              >
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-xs text-indigo-200 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PartnerBrands />

      <section className="page-section page-container">
        <div className="mb-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="section-title">Më të kërkuarat</h2>
              <p className="section-subtitle">Produkte trend me vlerësim të lartë</p>
            </div>
          </div>
          {loading ? (
            <ProductGridSkeleton count={4} />
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
              {topProducts.map((product) => (
                <ProductCard key={`top-${product.id}`} product={product} />
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="section-title">{sq.home.featured}</h2>
            <p className="section-subtitle">{sq.home.featuredSub}</p>
          </div>
          <Link to="/products" className="btn-secondary text-sm self-start sm:self-auto">
            {sq.common.viewAll}
          </Link>
        </div>
        {loading ? (
          <ProductGridSkeleton count={6} />
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      <section className="page-section bg-white border-y border-slate-200/80">
        <div className="page-container">
          <div className="text-center mb-10">
            <h2 className="section-title">{sq.home.categories}</h2>
            <p className="section-subtitle">{sq.home.categoriesSub}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {MAIN_CATEGORIES.map(({ name, icon, desc, color }) => (
              <Link
                key={name}
                to={`/products?category=${categoryQuery(name)}`}
                className="group card card-hover p-6 sm:p-8 text-center overflow-hidden relative"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-5 transition-opacity`}
                />
                <span className="text-4xl mb-4 block group-hover:scale-110 transition-transform">
                  {icon}
                </span>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-brand-600 transition-colors leading-snug">
                  {name}
                </h3>
                <p className="text-slate-500 text-sm mt-2">{desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section page-container">
        <div className="card bg-gradient-to-r from-brand-600 to-indigo-700 p-8 sm:p-12 text-center text-white overflow-hidden relative">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />
          <div className="relative">
            <h2 className="text-2xl sm:text-3xl font-bold">{sq.home.ctaTitle}</h2>
            <p className="text-indigo-100 mt-3 max-w-md mx-auto">
              {sq.home.ctaSub}
            </p>
            <Link
              to="/register"
              className="btn bg-white text-brand-700 mt-6 px-8 py-3 hover:bg-indigo-50 font-bold"
            >
              {sq.home.ctaBtn}
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
