import React from 'react';

export default function ProductCard({ product, isSelected, onSelect, onAddToCart }) {
  return (
    <div 
      onClick={onSelect} 
      className="glass-card" 
      style={{ 
        cursor: 'pointer', 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '12px', 
        border: isSelected ? '1px solid var(--accent-blue)' : '1px solid var(--glass-border)' 
      }}
    >
      <img src={product.image} alt={product.name} style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '10px' }} />
      <div>
        <span style={{ fontSize: '11px', color: 'var(--accent-blue)', fontWeight: 'bold' }}>{product.category.toUpperCase()}</span>
        <h3 style={{ margin: '4px 0 6px', fontSize: '16px' }}>{product.name}</h3>
        <span style={{ fontSize: '18px', fontWeight: '700' }}>₹{product.price.toLocaleString('en-IN')}</span>
      </div>
      <button 
        onClick={(e) => { e.stopPropagation(); onAddToCart(product); }} 
        className="btn-primary" 
        style={{ width: '100%', marginTop: 'auto' }}
      >
        Deploy To Cart
      </button>
    </div>
  );
}