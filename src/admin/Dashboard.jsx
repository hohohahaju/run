// src/admin/Dashboard.jsx
import React from 'react';

function Dashboard() {
  return (
    <div>
      <h2 style={{ marginBottom: '20px', color: '#334155' }}>Overview</h2>
      
      {/* Grid of Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
        
        <div style={cardStyle}>
          <p style={labelStyle}>Total Revenue</p>
          <h3 style={valueStyle}>$24,500</h3>
        </div>

        <div style={cardStyle}>
          <p style={labelStyle}>Active Users</p>
          <h3 style={valueStyle}>1,248</h3>
        </div>

        <div style={cardStyle}>
          <p style={labelStyle}>Products Sold</p>
          <h3 style={valueStyle}>482</h3>
        </div>

      </div>
    </div>
  );
}

// Quick clean inline styles for the cards
const cardStyle = {
  background: '#ffffff',
  padding: '24px',
  borderRadius: '12px',
  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)'
};
const labelStyle = { margin: 0, color: '#64748b', fontSize: '14px' };
const valueStyle = { margin: '8px 0 0 0', fontSize: '28px', color: '#1e293b' };

export default Dashboard;