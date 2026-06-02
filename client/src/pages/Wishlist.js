import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { productsAPI } from '../api';
import { ProductCard } from '../components/ProductCard';
import { ShopLayout } from '../components/ShopLayout';
import { Footer } from '../components/Footer';
import { ProductGridSkeleton } from '../components/LoadingSkeleton';
import { useWishlist } from '../hooks/useWishlist';
import { sq } from '../constants/sq';

export function Wishlist() {
  const { wishlistIds } = useWishlist();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWishlistProducts = async () => {
      try {
        setLoading(true);
        const response = await productsAPI.getAll({ limit: 500 });
        const items = response.data.data.filter((p) => wishlistIds.includes(p.id));
        setProducts(items);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchWishlistProducts();
  }, [wishlistIds]);

  return (
    <div className="animate-fade-in">
      <ShopLayout
        title={sq.wishlist.title}
        subtitle={sq.wishlist.subtitle}
        stats={[
          { label: 'Favorites', value: wishlistIds.length, color: 'bg-rose-500' },
          { label: sq.products.showing, value: products.length, color: 'bg-brand-500' },
        ]}
      >
        {loading ? (
          <ProductGridSkeleton count={4} />
        ) : products.length === 0 ? (
          <div className="empty-state">
            <span className="text-5xl mb-4">💖</span>
            <h3 className="text-xl font-bold text-slate-900">{sq.wishlist.empty}</h3>
            <p className="text-slate-500 mt-2">{sq.wishlist.emptySub}</p>
            <Link to="/products" className="btn-primary mt-5">{sq.common.startShopping}</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </ShopLayout>
      <Footer />
    </div>
  );
}
