// src/layout.jsx
import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import './index.css'; 

function Layout({ onLogout }) {
  return (
    <div className="dashboard-container">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <h2>AdminPanel</h2>
        </div>
        
        <nav className="sidebar-menu">
          {/* end ensures it only highlights when exactly on /admin */}
          <NavLink to="/admin" end className="menu-item">
            Home
          </NavLink>
          
          <NavLink to="/admin/dashboard" className="menu-item">
            Dashboard
          </NavLink>
          
          <NavLink to="/admin/products" className="menu-item">
            Products
          </NavLink>
          
          <NavLink to="/admin/about" className="menu-item">
            About
          </NavLink>
        </nav>
        
        <div className="sidebar-footer">
          <button className="logout-btn" onClick={onLogout}>Logout</button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        <header className="top-navbar">
          <h3>Welcome Back, Admin</h3>
          <div className="user-profile">🔔 Admin User</div>
        </header>
        
        <div className="content-body">
          {/* This component acts as a placeholder for whatever route is active */}
          <Outlet /> 
        </div>
      </main>
    </div>
  );
}

export default Layout;

