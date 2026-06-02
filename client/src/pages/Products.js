import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productsAPI } from '../api';
import { ProductCard } from '../components/ProductCard';
import { ShopLayout } from '../components/ShopLayout';
import { Footer } from '../components/Footer';
import { ProductGridSkeleton } from '../components/LoadingSkeleton';
import { MAIN_CATEGORIES } from '../constants/categories';
import { sq } from '../constants/sq';

export function Products() {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    brand: searchParams.get('brand') || '',
    q: searchParams.get('q') || '',
    sort: '',
    order: 'desc',
    page: 1,
  });

  useEffect(() => {
    const category = searchParams.get('category') || '';
    const brand = searchParams.get('brand') || '';
    const q = searchParams.get('q') || '';
    setFilters((prev) => ({ ...prev, category, brand, q }));
  }, [searchParams]);

  const fetchProducts = useCallback(async () => {
      try {
        setError('');
        setLoading(true);
        const params = {
          ...(filters.category && { category: filters.category }),
          ...(filters.brand && { brand: filters.brand }),
          ...(filters.q.trim() && { q: filters.q.trim() }),
          ...(filters.sort && { sort: filters.sort }),
          ...(filters.sort && { order: filters.order }),
          page: filters.page,
          limit: 500,
        };
        const response = await productsAPI.getAll(params);
        setProducts(response.data.data);
        setTotal(response.data.total);
      } catch (err) {
        console.error(err);
        setError('Nuk u ngarkuan produktet. Kontrollo serverin dhe provo përsëri.');
      } finally {
        setLoading(false);
      }
  }, [filters]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const availableBrands = useMemo(() => {
    const source = filters.category ? products.filter((p) => p.category === filters.category) : products;
    return [...new Set(source.map((p) => p.brand).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  }, [products, filters.category]);

  const groupedBySubcategory = useMemo(() => {
    if (!filters.category || products.length === 0) return null;
    const groups = {};
    products.forEach((p) => {
      const key = p.subcategory || 'Të tjera';
      if (!groups[key]) groups[key] = [];
      groups[key].push(p);
    });
    return Object.keys(groups)
      .sort((a, b) => a.localeCompare(b))
      .map((key) => ({ subcategory: key, items: groups[key] }));
  }, [products, filters.category]);

  const updateParams = (next) => {
    const params = new URLSearchParams(searchParams);
    Object.entries(next).forEach(([key, value]) => {
      if (value) params.set(key, value);
      else params.delete(key);
    });
    setSearchParams(params);
  };

  const setCategory = (category) => {
    setFilters((prev) => ({ ...prev, category, brand: '' }));
    updateParams({ category, brand: '' });
  };

  const setBrand = (brand) => {
    setFilters((prev) => ({ ...prev, brand }));
    updateParams({ brand });
  };

  const setQuery = (q) => {
    setFilters((prev) => ({ ...prev, q }));
    updateParams({ q: q.trim() });
  };

  const categoryLabel =
    MAIN_CATEGORIES.find((c) => c.name === filters.category)?.name || filters.category || sq.products.all;

  const renderGrid = (items) => (
    <div className="grid grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-3 sm:gap-5">
      {items.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );

  return (
    <div className="animate-fade-in">
      <ShopLayout
        title={sq.products.title}
        subtitle={sq.products.subtitle(total, MAIN_CATEGORIES.length)}
        stats={[
          { label: sq.products.showing, value: products.length, color: 'bg-brand-500' },
          { label: sq.common.total, value: total, color: 'bg-emerald-500' },
          { label: 'Kategoria', value: categoryLabel, color: 'bg-violet-500' },
        ]}
      >
        <div className="card p-4 sm:p-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
            <div className="lg:col-span-6">
              <input
                type="search"
                value={filters.q}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Kërko produkte, kategori ose marka..."
                className="input-field"
              />
            </div>
            <div className="lg:col-span-3">
              <select value={filters.brand} onChange={(e) => setBrand(e.target.value)} className="select-field">
                <option value="">Të gjitha markat</option>
                {availableBrands.map((brand) => (
                  <option key={brand} value={brand}>{brand}</option>
                ))}
              </select>
            </div>
            <div className="lg:col-span-3">
              <select
                value={filters.sort}
                onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
                className="select-field"
              >
                <option value="">{sq.products.default}</option>
                <option value="price">{sq.products.price}</option>
                <option value="rating">Vlerësimi</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCategory('')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              !filters.category
                ? 'bg-brand-600 text-white shadow-md shadow-brand-200'
                : 'bg-white border border-slate-200 text-slate-600 hover:border-brand-300 hover:text-brand-600'
            }`}
          >
            <span>🏪</span>
            Të gjitha
          </button>
          {MAIN_CATEGORIES.map(({ name, icon }) => (
            <button
              key={name}
              type="button"
              onClick={() => setCategory(name)}
              className={`inline-flex items-center gap-2 px-3 sm:px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all max-w-full ${
                filters.category === name
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-200'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-brand-300 hover:text-brand-600'
              }`}
            >
              <span className="shrink-0">{icon}</span>
              <span className="truncate">{name}</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          <div className="xl:col-span-1 space-y-4">
            <div className="card p-5">
              <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <span>⚙️</span> Filtrat
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    Marka
                  </label>
                  <select
                    value={filters.brand}
                    onChange={(e) => setBrand(e.target.value)}
                    className="select-field text-sm py-2.5"
                  >
                    <option value="">Të gjitha markat</option>
                    {availableBrands.map((brand) => (
                      <option key={brand} value={brand}>{brand}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    Rendit sipas
                  </label>
                  <select
                    value={filters.sort}
                    onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
                    className="select-field text-sm py-2.5"
                  >
                    <option value="">{sq.products.default}</option>
                    <option value="price">{sq.products.price}</option>
                    <option value="rating">Vlerësimi</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    Rendi
                  </label>
                  <select
                    value={filters.order}
                    onChange={(e) => setFilters({ ...filters, order: e.target.value })}
                    className="select-field text-sm py-2.5"
                    disabled={!filters.sort}
                  >
                    <option value="asc">{sq.products.lowHigh}</option>
                    <option value="desc">{sq.products.highLow}</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="xl:col-span-3">
            {loading ? (
              <ProductGridSkeleton count={8} />
            ) : error ? (
              <div className="empty-state">
                <span className="text-5xl mb-4">⚠️</span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Gabim në ngarkim</h3>
                <p className="text-slate-500 dark:text-slate-300 mt-2">{error}</p>
                <button
                  type="button"
                  onClick={fetchProducts}
                  className="btn-primary mt-5"
                >
                  Provo përsëri
                </button>
              </div>
            ) : products.length === 0 ? (
              <div className="empty-state">
                <span className="text-5xl mb-4">🔍</span>
                <h3 className="text-xl font-bold text-slate-900">{sq.products.noProducts}</h3>
                <p className="text-slate-500 mt-2">{sq.products.noProductsSub}</p>
                <button type="button" onClick={() => setCategory('')} className="btn-primary mt-4">
                  {sq.products.showAll}
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-4 text-sm text-slate-500">
                  <span>
                    {sq.products.showing}{' '}
                    <strong className="text-slate-800">{products.length}</strong> {sq.products.of}{' '}
                    <strong className="text-slate-800">{total}</strong>
                  </span>
                  {filters.sort && (
                    <span>
                      {filters.sort === 'price' ? sq.products.sortedByPrice : 'Renditur sipas vlerësimit'} ({filters.order === 'asc' ? '↑' : '↓'})
                    </span>
                  )}
                </div>

                {groupedBySubcategory ? (
                  <div className="space-y-10">
                    {groupedBySubcategory.map(({ subcategory, items }) => (
                      <section key={subcategory}>
                        <h2 className="text-lg font-bold text-slate-900 mb-4 pb-2 border-b border-slate-200">
                          {subcategory}
                          <span className="ml-2 text-sm font-normal text-slate-500">
                            ({items.length})
                          </span>
                        </h2>
                        {renderGrid(items)}
                      </section>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-12">
                    {MAIN_CATEGORIES.map((cat) => {
                      const items = products.filter((p) => p.category === cat.name);
                      if (items.length === 0) return null;
                      return (
                        <section key={cat.name}>
                          <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-200">
                            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                              <span>{cat.icon}</span>
                              {cat.name}
                            </h2>
                            <button
                              type="button"
                              onClick={() => setCategory(cat.name)}
                              className="text-sm font-semibold text-brand-600 hover:text-brand-700"
                            >
                              {sq.common.viewAll}
                            </button>
                          </div>
                          {renderGrid(items)}
                        </section>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </ShopLayout>
      <Footer />
    </div>
  );
}
