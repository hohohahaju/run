// src/admin/about.jsx
import React from 'react';

function About() {
  return (
    <div style={{ maxWidth: '600px', background: '#fff', padding: '32px', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
      <h2 style={{ margin: '0 0 8px 0', color: '#1e293b' }}>About AdminPanel</h2>
      <p style={{ margin: '0 0 24px 0', color: '#64748b', lineHeight: '1.5' }}>
        This application provides real-time system analysis, user metrics routing, and store inventory control.
      </p>

      <hr style={{ border: 'none', borderTop: '1px solid #e2e8f0', margin: '20px 0' }} />

      <h4 style={{ margin: '0 0 12px 0', color: '#334155' }}>System Specifications</h4>
      
      <div style={infoRowStyle}>
        <span style={labelStyle}>Business Version</span>
        <span style={valueStyle}>v2.6.1-stable</span>
      </div>
      
      <div style={infoRowStyle}>
        <span style={labelStyle}>React Framework</span>
        <span style={valueStyle}>v18.x / React Router v6</span>
      </div>

      <div style={infoRowStyle}>
        <span style={labelStyle}>Server Status</span>
        <span style={{ ...valueStyle, color: '#10b981', fontWeight: '600' }}>● Operational</span>
      </div>
    </div>
  );
}

const infoRowStyle = { display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px dashed #f1f5f9' };
const labelStyle = { color: '#64748b', fontSize: '14px' };
const valueStyle = { color: '#1e293b', fontSize: '14px' };

export default About;