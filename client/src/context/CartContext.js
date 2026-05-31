import React, { createContext, useState, useCallback, useEffect } from 'react';
import { cartAPI, productsAPI } from '../api';

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [initialized, setInitialized] = useState(false);

  const fetchCart = useCallback(async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      setCartItems([]);
      setInitialized(true);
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
    try {
      await cartAPI.addItem(productId, quantity);
      await fetchCart();
    } catch (err) {
      console.error(err);
      throw err;
    }
  }, [fetchCart]);

  const updateItemQuantity = useCallback(async (productId, quantity) => {
    try {
      await cartAPI.updateItem(productId, quantity);
      await fetchCart();
    } catch (err) {
      console.error(err);
    }
  }, [fetchCart]);

  const removeFromCart = useCallback(async (productId) => {
    try {
      await cartAPI.removeItem(productId);
      await fetchCart();
    } catch (err) {
      console.error(err);
    }
  }, [fetchCart]);

  const clearCart = useCallback(async () => {
    try {
      await cartAPI.clearCart();
      setCartItems([]);
    } catch (err) {
      console.error(err);
    }
  }, []);

  return (
    <CartContext.Provider
      value={{
        cartItems,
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
