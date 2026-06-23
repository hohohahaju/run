// src/admin/home.jsx
import React from 'react';

function Home() {
  return (
    <div style={containerStyle}>
      <div style={welcomeHeroStyle}>
        <h1 style={{ margin: 0, fontSize: '2rem', color: '#1e293b' }}>Welcome to Your Admin Control Center</h1>
        <p style={{ margin: '8px 0 0 0', color: '#64748b' }}>Here is a quick look at your system state for today.</p>
      </div>

      <div style={gridStyle}>
        <div style={cardStyle}>
          <h3 style={cardTitleStyle}>Getting Started</h3>
          <p style={cardTextStyle}>Manage your storage inventory, adjust pricing metrics, or check on recent buyer behaviors directly from the panel links.</p>
        </div>

        <div style={cardStyle}>
          <h3 style={cardTitleStyle}> System Update</h3>
          <p style={cardTextStyle}>Database migration successfully completed. System latency is down by 14% across all regions.</p>
        </div>
      </div>
    </div>
  );
}

// Reusable local styles
const containerStyle = { display: 'flex', flexDirection: 'column', gap: '24px' };
const welcomeHeroStyle = { background: '#fff', padding: '32px', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' };
const gridStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' };
const cardStyle = { background: '#fff', padding: '24px', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' };
const cardTitleStyle = { margin: '0 0 12px 0', color: '#334155', fontSize: '1.2rem' };
const cardTextStyle = { margin: 0, color: '#64748b', lineHeight: '1.6', fontSize: '14px' };

export default Home;