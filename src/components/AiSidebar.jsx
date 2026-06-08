import React from 'react';
import { Sparkles } from 'lucide-react';

export default function AiSidebar({ selectedProduct, recommendations, onAddToCart }) {
  return (
    <aside className="glass-panel" style={{ background: 'var(--glass-bg)', padding: '20px', borderRadius: '16px', position: 'sticky', top: '100px', border: '1px solid var(--glass-border)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-blue)', marginBottom: '14px', fontWeight: 'bold' }}>
        <Sparkles size={18} />
        AI Adaptive Module
      </div>
      {selectedProduct ? (
        <div>
          <p style={{ fontSize: '13px', margin: '0 0 10px', color: 'var(--muted-text)' }}>Context Tracker Target: <strong>{selectedProduct.name}</strong></p>
          <h4 style={{ fontSize: '14px', margin: '15px 0 10px' }}>Recommended Ecosystem Adapters:</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {recommendations.map(rec => (
              <div key={rec.id} style={{ display: 'flex', gap: '10px', alignItems: 'center', background: 'rgba(0,0,0,0.15)', padding: '8px', borderRadius: '8px' }}>
                <img src={rec.image} style={{ width: '45px', height: '45px', objectFit: 'cover', borderRadius: '6px' }} alt={rec.name} />
                <div style={{ flex: 1 }}>
                  <h5 style={{ margin: '0', fontSize: '12px' }}>{rec.name}</h5>
                  <span style={{ fontSize: '12px', fontWeight: 'bold' }}>₹{rec.price.toLocaleString('en-IN')}</span>
                </div>
                <button onClick={() => onAddToCart(rec)} className="btn-primary" style={{ padding: '4px 8px', fontSize: '11px' }}>Add</button>
              </div>
            ))}
          </div>
        </div>
      ) : <p style={{ fontSize: '13px', color: 'var(--muted-text)' }}>Select a catalog card to stream automated layout updates.</p>}
    </aside>
  );
}