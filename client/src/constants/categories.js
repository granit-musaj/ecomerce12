export const MAIN_CATEGORIES = [
  {
    id: 'smartphone',
    name: 'Smartphone',
    icon: '📱',
    desc: 'Apple, Samsung, Xiaomi, Google, OnePlus',
    color: 'from-blue-500 to-indigo-600',
  },
  {
    id: 'smartwatch',
    name: 'Smartwatch',
    icon: '⌚',
    desc: 'GPS, bateri dhe monitorim shëndeti',
    color: 'from-violet-500 to-purple-700',
  },
  {
    id: 'pc-laptop',
    name: 'PC & Laptop',
    icon: '💻',
    desc: 'Laptop, monitorë dhe pajisje gaming',
    color: 'from-slate-600 to-slate-800',
  },
  {
    id: 'rroba',
    name: 'Rroba',
    icon: '👕',
    desc: 'Maica, pantallona, xhempera dhe këpucë',
    color: 'from-rose-500 to-pink-600',
  },
  {
    id: 'gjera-shtepiake',
    name: 'Gjëra Shtëpiake',
    icon: '🏠',
    desc: 'Dekor dhe produkte esenciale për shtëpi',
    color: 'from-emerald-500 to-green-600',
  },
  {
    id: 'aksesore-vetura',
    name: 'Aksesorë për Vetura',
    icon: '🚗',
    desc: 'Aksesorë praktikë për rehati dhe siguri',
    color: 'from-amber-500 to-orange-600',
  },
];

export const CATEGORY_COLORS = {
  Smartphone: 'from-blue-500 to-indigo-600',
  Smartwatch: 'from-violet-500 to-purple-700',
  'PC & Laptop': 'from-slate-600 to-slate-800',
  Rroba: 'from-rose-500 to-pink-600',
  'Gjëra Shtëpiake': 'from-emerald-500 to-green-600',
  'Aksesorë për Vetura': 'from-amber-500 to-orange-600',
};

export function categoryQuery(name) {
  return encodeURIComponent(name);
}
