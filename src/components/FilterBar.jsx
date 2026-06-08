import React from 'react';

export default function FilterBar({ searchQuery, setSearchQuery, selectedCategory, setSelectedCategory, sortBy, setSortBy }) {
  const categories = ['All', 'Phones', 'Laptops', 'Cameras', 'Audio', 'Wearables'];

  return (
    <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '30px', padding: '0 6%' }}>
      <input 
        type="text" 
        placeholder="Search catalog hardware..." 
        value={searchQuery} 
        onChange={(e) => setSearchQuery(e.target.value)} 
        className="custom-input" 
        style={{ minWidth: '280px' }} 
      />
      
      <select 
        value={selectedCategory} 
        onChange={(e) => setSelectedCategory(e.target.value)} 
        className="custom-input" 
        style={{ background: 'var(--bg-color)' }}
      >
        {categories.map(c => <option key={c} value={c}>{c}</option>)}
      </select>

      <select 
        value={sortBy} 
        onChange={(e) => setSortBy(e.target.value)} 
        className="custom-input" 
        style={{ background: 'var(--bg-color)' }}
      >
        <option value="default">Default Sort</option>
        <option value="low">Price: Low to High</option>
        <option value="high">Price: High to Low</option>
      </select>
    </div>
  );
}