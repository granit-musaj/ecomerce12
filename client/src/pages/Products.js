import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productsAPI } from '../api';
import { ProductCard } from '../components/ProductCard';
import { ShopLayout } from '../components/ShopLayout';
import { Footer } from '../components/Footer';
import { ProductGridSkeleton } from '../components/LoadingSkeleton';

const categories = [
  { value: '', label: 'All', icon: '🏪', count: 15 },
  { value: 'Electronics', label: 'Electronics', icon: '💻', count: 5 },
  { value: 'Clothing', label: 'Clothing', icon: '👕', count: 5 },
  { value: 'Books', label: 'Books', icon: '📚', count: 5 },
];

export function Products() {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    sort: '',
    order: 'asc',
    page: 1
  });

  useEffect(() => {
    const category = searchParams.get('category') || '';
    setFilters(prev => ({ ...prev, category }));
  }, [searchParams]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const params = {
          ...(filters.category && { category: filters.category }),
          ...(filters.sort && { sort: filters.sort }),
          ...(filters.sort && { order: filters.order }),
          page: filters.page,
          limit: 12
        };
        const response = await productsAPI.getAll(params);
        setProducts(response.data.data);
        setTotal(response.data.total);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [filters]);

  const setCategory = (cat) => {
    setFilters(prev => ({ ...prev, category: cat }));
    if (cat) setSearchParams({ category: cat });
    else setSearchParams({});
  };

  return (
    <div className="animate-fade-in">
      <ShopLayout
        title="Product Catalog"
        subtitle={`Browse ${total} products across 3 categories`}
        stats={[
          { label: 'Showing', value: products.length, color: 'bg-brand-500' },
          { label: 'Total', value: total, color: 'bg-emerald-500' },
          { label: 'Category', value: filters.category || 'All', color: 'bg-violet-500' },
        ]}
      >
        {/* Category pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map(({ value, label, icon }) => (
            <button
              key={value || 'all'}
              onClick={() => setCategory(value)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                filters.category === value
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-200'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-brand-300 hover:text-brand-600'
              }`}
            >
              <span>{icon}</span>
              {label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          {/* Filters sidebar (mobile: card on top) */}
          <div className="xl:col-span-1 space-y-4">
            <div className="card p-5">
              <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <span>⚙️</span> Filters
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Sort By</label>
                  <select
                    value={filters.sort}
                    onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
                    className="select-field text-sm py-2.5"
                  >
                    <option value="">Default</option>
                    <option value="price">Price</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Order</label>
                  <select
                    value={filters.order}
                    onChange={(e) => setFilters({ ...filters, order: e.target.value })}
                    className="select-field text-sm py-2.5"
                    disabled={!filters.sort}
                  >
                    <option value="asc">Low to High</option>
                    <option value="desc">High to Low</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="card p-5 bg-gradient-to-br from-slate-900 to-slate-800 text-white hidden xl:block">
              <p className="text-xs font-semibold text-slate-400 uppercase">Deal of the day</p>
              <p className="font-bold text-lg mt-2">Up to 30% off Electronics</p>
              <p className="text-slate-400 text-xs mt-2">Limited time offer on selected items</p>
              <button
                onClick={() => setCategory('Electronics')}
                className="mt-4 w-full py-2 rounded-lg bg-brand-500 hover:bg-brand-400 text-sm font-bold transition-colors"
              >
                Shop Electronics
              </button>
            </div>
          </div>

          {/* Product grid */}
          <div className="xl:col-span-3">
            {loading ? (
              <ProductGridSkeleton count={6} />
            ) : products.length === 0 ? (
              <div className="empty-state">
                <span className="text-5xl mb-4">🔍</span>
                <h3 className="text-xl font-bold text-slate-900">No products found</h3>
                <p className="text-slate-500 mt-2">Try a different category or filter</p>
                <button onClick={() => setCategory('')} className="btn-primary mt-4">Show All Products</button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-4 text-sm text-slate-500">
                  <span>Showing <strong className="text-slate-800">{products.length}</strong> of <strong className="text-slate-800">{total}</strong> products</span>
                  {filters.sort && (
                    <span>Sorted by price ({filters.order === 'asc' ? '↑' : '↓'})</span>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {products.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </ShopLayout>
      <Footer />
    </div>
  );
}
