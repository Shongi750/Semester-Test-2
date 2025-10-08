
import { ref, onValue, set } from 'firebase/database';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { database } from './firebaseConfig';
import { AuthContext } from './AuthProvider';
import React, { createContext, useState } from 'react';

export const CartContext = createContext({
  cart: {},
  addToCart: () => {},
  updateQuantity: () => {},
  removeItem: () => {},
  totalPrice: () => 0,
});

export default function CartProvider({ children }) {
  const [cart, setCart] = useState({});

  
  function addToCart(id, product, quantity = 1) {
    console.log('CartProvider.addToCart', { id, quantity });
    setCart(prev => {
      const next = { ...prev };
      const existing = next[id];
      if (existing) {
        next[id] = { product: existing.product, quantity: existing.quantity + quantity };
      } else {
        next[id] = { product, quantity };
      }
      console.log('Cart updated ->', next);
      return next;
    });
  }

  function updateQuantity(id, quantity) {
    setCart(prev => {
      const next = { ...prev };
      if (!next[id]) return prev;
      if (quantity <= 0) {
        delete next[id];
      } else {
        next[id] = { ...next[id], quantity };
      }
      return next;
    });
  }

  function removeItem(id) {
    setCart(prev => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }

  function totalPrice() {
    return Object.values(cart).reduce((sum, it) => sum + ((it.product?.price ?? 0) * (it.quantity ?? 0)), 0);
  }

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQuantity, removeItem, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}