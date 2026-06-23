// src/admin/Product.jsx
import React from 'react';

function Product() {
  // Sample inventory array
  const products = [
    { id: '#PRD-001', name: 'Wireless Headphones', category: 'Electronics', stock: 42, price: '$89.99' },
    { id: '#PRD-002', name: 'Ergonomic Desk Chair', category: 'Furniture', stock: 12, price: '$199.50' },
    { id: '#PRD-003', name: 'Smart Fitness Watch', category: 'Electronics', stock: 85, price: '$129.00' },
    { id: '#PRD-004', name: 'Stainless Water Bottle', category: 'Accessories', stock: 150, price: '$24.95' },
  ];

  return (
    <div style={{ background: '#fff', padding: '24px', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
      <div style={{ display: 'flex', justifyContent: 'between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ margin: 0, color: '#1e293b' }}>Product Inventory</h2>
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #f1f5f9', color: '#64748b', fontSize: '14px' }}>
            <th style={thStyle}>ID</th>
            <th style={thStyle}>Product Name</th>
            <th style={thStyle}>Category</th>
            <th style={thStyle}>Stock</th>
            <th style={thStyle}>Price</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p, idx) => (
            <tr key={idx} style={{ borderBottom: '1px solid #f1f5f9', color: '#334155', fontSize: '15px' }}>
              <td style={tdStyle}>{p.id}</td>
              <td style={{ ...tdStyle, fontWeight: '500' }}>{p.name}</td>
              <td style={tdStyle}>{p.category}</td>
              <td style={tdStyle}>{p.stock} units</td>
              <td style={tdStyle}>{p.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const thStyle = { padding: '12px 8px', fontWeight: '600' };
const tdStyle = { padding: '16px 8px' };

export default Product;