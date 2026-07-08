import React, { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthProvider'; // Add this import

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const { user, isAuthenticated } = useAuth(); // Get auth state

  // Load cart from localStorage when component mounts
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Clear cart when user logs out
  useEffect(() => {
    if (!isAuthenticated) {
      // Optional: Clear cart when user logs out
      // setCartItems([]);
      // localStorage.removeItem('cart');
    }
  }, [isAuthenticated]);

  const addToCart = (service) => {
    setCartItems(prevItems => {
      // Check if item already exists in cart
      const existingItem = prevItems.find(item => item.slug === service.slug);
      
      if (existingItem) {
        // Update quantity if exists
        return prevItems.map(item =>
          item.slug === service.slug
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // Add new item
        return [...prevItems, { ...service, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (slug) => {
    setCartItems(prevItems => prevItems.filter(item => item.slug !== slug));
  };

  const updateQuantity = (slug, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(slug);
      return;
    }
    
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.slug === slug ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem('cart');
  };

  const cartTotal = cartItems.reduce((total, item) => {
    return total + (item.price || 999) * item.quantity;
  }, 0);

  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartTotal,
      cartCount
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};