
import React from 'react';
import AuthProvider from './context/AuthProvider';
import CartProvider from './context/CartProvider';
import AppNavigator from './context/navigation';

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppNavigator />
      </CartProvider>
    </AuthProvider>
  );
}
