import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="mt-auto bg-slate-900 text-white">
      <div className="page-container py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 font-bold">E</span>
              <span className="text-xl font-bold">E-Shop</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Your trusted online shopping destination. Quality products, fast delivery, secure checkout.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-slate-300">Shop</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link to="/products" className="hover:text-white transition-colors">All Products</Link></li>
              <li><Link to="/products?category=Electronics" className="hover:text-white transition-colors">Electronics</Link></li>
              <li><Link to="/products?category=Clothing" className="hover:text-white transition-colors">Clothing</Link></li>
              <li><Link to="/products?category=Books" className="hover:text-white transition-colors">Books</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-slate-300">Account</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link to="/login" className="hover:text-white transition-colors">Login</Link></li>
              <li><Link to="/register" className="hover:text-white transition-colors">Register</Link></li>
              <li><Link to="/cart" className="hover:text-white transition-colors">Cart</Link></li>
              <li><Link to="/orders" className="hover:text-white transition-colors">Orders</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-slate-300">Contact</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>info@eshop.com</li>
              <li>+355 69 123 4567</li>
              <li>Tirana, Albania</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 mt-10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} E-Shop. All rights reserved.</p>
          <p>Built with React & Node.js</p>
        </div>
      </div>
    </footer>
  );
}
