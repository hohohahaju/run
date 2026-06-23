// src/Login.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

function Login({ onLogin }) {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(); // Sets login state to true in App.js
    navigate('/admin'); // Sends user straight to the dashboard workspace
  };

  return (
    <div style={loginContainerStyle}>
      <form onSubmit={handleSubmit} style={formStyle}>
        <h2>Admin Login</h2>
        <input type="text" placeholder="Username" style={inputStyle} required />
        <input type="password" placeholder="Password" style={inputStyle} required />
        <button type="submit" style={btnStyle}>Login</button>
      </form>
    </div>
  );
}

// Keeping your login styles intact
const loginContainerStyle = { display: 'flex', height: '100vh', justifyContent: 'center', alignItems: 'center', background: '#f8f9fa' };
const formStyle = { background: '#fff', padding: '40px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column', gap: '15px', width: '300px' };
const inputStyle = { padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' };
const btnStyle = { padding: '10px', background: '#1e293b', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' };

export default Login;