import React, { createContext, useState, useCallback, useEffect, useMemo } from 'react';
import { cartAPI, productsAPI } from '../api';

export const CartContext = createContext();

const GUEST_CART_KEY = 'guest_cart_v1';

function loadGuestCart() {
  try {
    const raw = localStorage.getItem(GUEST_CART_KEY);
    const parsed = JSON.parse(raw || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveGuestCart(items) {
  localStorage.setItem(GUEST_CART_KEY, JSON.stringify(items));
}

export function getCartQuantity(items) {
  return items.reduce((sum, item) => sum + (item.quantity || 0), 0);
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [initialized, setInitialized] = useState(false);

  const fetchCart = useCallback(async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      // Guest cart (localStorage)
      try {
        setLoading(true);
        const guestItems = loadGuestCart(); // [{productId, quantity}]
        if (guestItems.length === 0) {
          setCartItems([]);
          return;
        }

        const itemsWithDetails = await Promise.all(
          guestItems.map(async (item) => {
            try {
              const productResponse = await productsAPI.getById(item.productId);
              return { ...item, product: productResponse.data };
            } catch {
              return null;
            }
          })
        );

        setCartItems(itemsWithDetails.filter(Boolean));
      } finally {
        setLoading(false);
        setInitialized(true);
      }
      return;
    }

    try {
      setLoading(true);
      const response = await cartAPI.getCart();
      const items = response.data.items || [];

      if (items.length === 0) {
        setCartItems([]);
        return;
      }

      const itemsWithDetails = await Promise.all(
        items.map(async (item) => {
          try {
            const productResponse = await productsAPI.getById(item.productId);
            return { ...item, product: productResponse.data };
          } catch {
            return null;
          }
        })
      );

      setCartItems(itemsWithDetails.filter(Boolean));
    } catch (err) {
      console.error(err);
      setCartItems([]);
    } finally {
      setLoading(false);
      setInitialized(true);
    }
  }, []);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addToCart = useCallback(async (productId, quantity = 1) => {
    const token = localStorage.getItem('token');
    if (!token) {
      // Guest add: increment local quantity each click
      const current = loadGuestCart();
      const existing = current.find((i) => i.productId === productId);
      const next = existing
        ? current.map((i) =>
          i.productId === productId ? { ...i, quantity: i.quantity + quantity } : i
        )
        : [...current, { productId, quantity }];
      saveGuestCart(next);
      await fetchCart();
      return;
    }

    setCartItems((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return prev;
    });

    try {
      await cartAPI.addItem(productId, quantity);
      await fetchCart();
    } catch (err) {
      await fetchCart();
      console.error(err);
      throw err;
    }
  }, [fetchCart]);

  const updateItemQuantity = useCallback(async (productId, quantity) => {
    const token = localStorage.getItem('token');
    if (!token) {
      const current = loadGuestCart();
      const next = current
        .map((i) => (i.productId === productId ? { ...i, quantity } : i))
        .filter((i) => i.quantity > 0);
      saveGuestCart(next);
      await fetchCart();
      return;
    }
    try {
      await cartAPI.updateItem(productId, quantity);
      await fetchCart();
    } catch (err) {
      console.error(err);
    }
  }, [fetchCart]);

  const removeFromCart = useCallback(async (productId) => {
    const token = localStorage.getItem('token');
    if (!token) {
      const current = loadGuestCart();
      const next = current.filter((i) => i.productId !== productId);
      saveGuestCart(next);
      await fetchCart();
      return;
    }
    try {
      await cartAPI.removeItem(productId);
      await fetchCart();
    } catch (err) {
      console.error(err);
    }
  }, [fetchCart]);

  const clearCart = useCallback(async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      saveGuestCart([]);
      setCartItems([]);
      return;
    }
    try {
      await cartAPI.clearCart();
      setCartItems([]);
    } catch (err) {
      console.error(err);
    }
  }, []);

  const cartCount = useMemo(() => getCartQuantity(cartItems), [cartItems]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        addToCart,
        updateItemQuantity,
        removeFromCart,
        clearCart,
        fetchCart,
        loading,
        initialized,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
