// src/App.js
import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './layout';
import Login from './Login';
import ProductList from './admin/ProductList'; // 1. FIXED THIS IMPORT PATH
import Dashboard from './admin/Dashboard';
import { CartProvider } from './context/CartContext';   
import Home from './admin/home';           
import About from './admin/about';         
import Cart from './admin/Cart';
function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => setIsLoggedIn(true);
  const handleLogout = () => setIsLoggedIn(false);

  return (
  <CartProvider>
    <BrowserRouter>
      <Routes>
        {/* Login Route */}
        <Route 
          path="/login" 
          element={!isLoggedIn ? <Login onLogin={handleLogin} /> : <Navigate to="/admin" />} 
        />

        {/* Protected Admin Routes */}
        <Route 
          path="/admin" 
          element={isLoggedIn ? <Layout onLogout={handleLogout} /> : <Navigate to="/login" />}
        >
          <Route index element={<Home />} />               
          <Route path="dashboard" element={<Dashboard />} /> 
          
          {/* 2. FIXED THIS PATH TO MATCH YOUR LAYOUT.JSX */}
          <Route path="products" element={<ProductList />} />   
          <Route path="cart" element={<Cart />} />
          <Route path="about" element={<About />} />       
        </Route>

        <Route path="*" element={<Navigate to={isLoggedIn ? "/admin" : "/login"} />} />
      </Routes>
    </BrowserRouter>
  </CartProvider>
  );
}

export default App;