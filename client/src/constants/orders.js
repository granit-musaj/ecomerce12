export const PAYMENT_OPTIONS = [
  { value: 'credit-card', label: 'Kartë krediti', icon: '💳', online: true },
  { value: 'paypal', label: 'PayPal', icon: '🅿️', online: true },
  { value: 'bank-transfer', label: 'Transfer bankar', icon: '🏦', online: true },
  {
    value: 'cash-on-delivery',
    label: 'Para në dorë',
    icon: '💵',
    online: false,
    description: 'Paguani kur merrni paketën nga posta',
  },
];

export const PAYMENT_METHOD_LABELS = {
  'credit-card': 'Kartë krediti',
  paypal: 'PayPal',
  'bank-transfer': 'Transfer bankar',
  'cash-on-delivery': 'Para në dorë',
};

export const ORDER_STATUS_LABELS = {
  at_post: 'Tek posta',
  pending: 'Në pritje',
  shipped: 'Në transport',
  delivered: 'Dorëzuar',
  cancelled: 'Anuluar',
};

export const PAYMENT_STATUS_LABELS = {
  paid: 'E paguar',
  pending: 'Në pritje (para në dorë)',
};

export const ORDER_STATUS_STYLES = {
  at_post: 'bg-indigo-100 text-indigo-700',
  pending: 'bg-amber-100 text-amber-700',
  shipped: 'bg-blue-100 text-blue-700',
  delivered: 'bg-emerald-100 text-emerald-700',
  cancelled: 'bg-red-100 text-red-700',
};
