import React, { createContext, useState } from 'react';

const STORAGE_KEY = 'wishlist_ids_v1';

function loadInitial() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = JSON.parse(raw || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [ids, setIds] = useState(loadInitial);

  const toggle = (productId) => {
    setIds((prev) => {
      const next = prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  };

  const isFavorite = (productId) => ids.includes(productId);

  const value = {
    wishlistIds: ids,
    wishlistCount: ids.length,
    toggleWishlist: toggle,
    isFavorite,
  };

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}
