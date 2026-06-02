import { Link } from 'react-router-dom';
import { MAIN_CATEGORIES, categoryQuery } from '../constants/categories';

export function Footer() {
  return (
    <footer className="mt-auto bg-slate-900 text-white">
      <div className="page-container py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 font-bold">
                G
              </span>
              <span className="text-xl font-bold">G-shop</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Destinacioni juaj i besuar për blerje online. Produkte cilësore, dorëzim i shpejtë, pagesë e
              sigurt.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-slate-300">Kategoritë</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/products" className="hover:text-white transition-colors">
                  Të gjitha produktet
                </Link>
              </li>
              {MAIN_CATEGORIES.map(({ name }) => (
                <li key={name}>
                  <Link
                    to={`/products?category=${categoryQuery(name)}`}
                    className="hover:text-white transition-colors"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-slate-300">Llogaria</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/login" className="hover:text-white transition-colors">
                  Hyrje
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-white transition-colors">
                  Regjistrim
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-white transition-colors">
                  Shporta
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-white transition-colors">
                  Favorites
                </Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-white transition-colors">
                  Porositë
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-slate-300">Kontakt</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <a href="mailto:granit.musaj03@gmail.com" className="hover:text-white transition-colors">
                  granit.musaj03@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+38348881773" className="hover:text-white transition-colors">
                  048-881-773
                </a>
              </li>
              <li>Kline, Kosovo</li>
              <li className="pt-2 flex gap-2">
                <a href="https://wa.me/38348881773" target="_blank" rel="noreferrer" className="badge bg-green-600 text-white">WhatsApp</a>
                <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" className="badge bg-blue-600 text-white">Facebook</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
