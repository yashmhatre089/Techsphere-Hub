import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FilterBar from './components/FilterBar';
import ProductCard from './components/ProductCard';
import AiSidebar from './components/AiSidebar';
import { productsData } from './data/products';
import { Trash2, CheckCircle } from 'lucide-react';

export default function App() {
  const [products] = useState(productsData);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [selectedProduct, setSelectedProduct] = useState(productsData[0]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  const [theme, setTheme] = useState(() => localStorage.getItem('ts_theme') || 'dark');
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('ts_cart')) || []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('ts_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('ts_cart', JSON.stringify(cart));
  }, [cart]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  const addToCart = (product) => {
    setCart(prev => {
      const match = prev.find(item => item.id === product.id);
      if (match) return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(item => item.id !== id));
  const cartTotal = cart.reduce((total, item) => total + (item.price * item.qty), 0);

  const triggerCheckout = () => {
    setCheckoutSuccess(true);
    setCart([]);
    setTimeout(() => {
      setCheckoutSuccess(false);
      setIsCartOpen(false);
    }, 2500);
  };

  const getAIRecommendations = () => {
    if (!selectedProduct) return [];
    const mappingRules = {
      'Phones': ['Audio', 'Wearables'],
      'Laptops': ['Audio'],
      'Cameras': ['Audio', 'Laptops'],
      'Audio': ['Phones', 'Wearables'],
      'Wearables': ['Phones']
    };
    const targetCategories = mappingRules[selectedProduct.category] || [];
    return products.filter(p => targetCategories.includes(p.category) && p.id !== selectedProduct.id).slice(0, 2);
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.brand.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (sortBy === 'low') filteredProducts.sort((a, b) => a.price - b.price);
  if (sortBy === 'high') filteredProducts.sort((a, b) => b.price - a.price);

  return (
    <div style={{ minHeight: '100vh', paddingBottom: '60px' }}>
      <Navbar cartCount={cart.reduce((a, c) => a + c.qty, 0)} theme={theme} toggleTheme={toggleTheme} onOpenCart={() => setIsCartOpen(true)} />
      
      <Hero />

      <FilterBar 
        searchQuery={searchQuery} setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory}
        sortBy={sortBy} setSortBy={setSortBy}
      />

      <main style={{ padding: '0 6%', display: 'grid', gridTemplateColumns: '3fr 1fr', gap: '30px', alignItems: 'start' }}>
        <div>
          <h2 style={{ fontSize: '20px', marginBottom: '20px' }}>Hardware Registry ({filteredProducts.length})</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
            {filteredProducts.map(p => (
              <ProductCard 
                key={p.id} 
                product={p} 
                isSelected={selectedProduct?.id === p.id} 
                onSelect={() => setSelectedProduct(p)} 
                onAddToCart={addToCart} 
              />
            ))}
          </div>
        </div>

        <AiSidebar 
          selectedProduct={selectedProduct} 
          recommendations={getAIRecommendations()} 
          onAddToCart={addToCart} 
        />
      </main>

      {isCartOpen && (
        <div style={{ position: 'fixed', top: '0', right: '0', bottom: '0', left: '0', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: '200', display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ width: '100%', maxWidth: '420px', background: 'var(--bg-color)', borderLeft: '1px solid var(--glass-border)', padding: '30px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ margin: '0', fontSize: '20px' }}>Allocation Matrix</h2>
              <button onClick={() => setIsCartOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-color)', cursor: 'pointer', fontSize: '16px' }}>Close</button>
            </div>

            {checkoutSuccess ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', margin: 'auto 0', textAlign: 'center', color: '#2ed573' }}>
                <CheckCircle size={48} />
                <h3>Settlement Executed Successfully!</h3>
              </div>
            ) : cart.length === 0 ? (
              <p style={{ color: 'var(--muted-text)', textAlign: 'center', marginTop: '100px' }}>Empty Allocation Matrix</p>
            ) : (
              <>
                <div style={{ flex: '1', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {cart.map(item => (
                    <div key={item.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', paddingBottom: '12px', borderBottom: '1px solid var(--glass-border)' }}>
                      <img src={item.image} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '6px' }} alt={item.name} />
                      <div style={{ flex: '1' }}>
                        <h4 style={{ margin: '0 0 4px', fontSize: '14px' }}>{item.name}</h4>
                        <span style={{ fontSize: '13px', color: 'var(--accent-blue)', fontWeight: 'bold' }}>{item.qty}x - ₹{item.price.toLocaleString('en-IN')}</span>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', color: '#ff4757', cursor: 'pointer' }}><Trash2 size={16} /></button>
                    </div>
                  ))}
                </div>
                <div style={{ paddingTop: '20px', borderTop: '1px solid var(--glass-border)', marginTop: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', fontSize: '18px', fontWeight: 'bold' }}>
                    <span>Aggregate Total:</span>
                    <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                  </div>
                  <button onClick={triggerCheckout} className="btn-primary" style={{ width: '100%', padding: '14px' }}>Execute Vault Checkout</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}