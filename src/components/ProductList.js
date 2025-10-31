import React, { useState, useEffect } from 'react';

const ProductList = ({ products, onAddProduct }) => {
  // ===========================================================================
  // STATE MANAGEMENT - WORKING CORRECTLY
  // ===========================================================================
  const [filter, setFilter] = useState('all');
  const [filteredProducts, setFilteredProducts] = useState([]);

  // ===========================================================================
  // ✅ CRITICAL FIX: useEffect WITH PROPER DEPENDENCY ARRAY
  // ===========================================================================
  // 🐛 BUG BEFORE: useEffect(() => { ... }); ← MISSING DEPENDENCY ARRAY
  //    CAUSED: Infinite re-renders, console spam, performance issues
  //    
  // ✅ FIX AFTER: useEffect(() => { ... }, [products, filter]);
  //    RESULT: Only runs when products or filter actually change
  // ===========================================================================
  useEffect(() => {
    console.log('Filtering products...'); // ✅ Now only logs when dependencies change
    
    if (filter === 'all') {
      setFilteredProducts(products);
    } else if (filter === 'inStock') {
      setFilteredProducts(products.filter(product => product.inStock));
    } else {
      setFilteredProducts(products.filter(product => !product.inStock));
    }
  }, [products, filter]); // ✅ CRITICAL FIX: Added dependency array

  // ===========================================================================
  // Filter change handler - WORKING CORRECTLY
  // ===========================================================================
  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
  };

  return (
    <div className="product-list">
      <h2>Product Management</h2>
      
      {/* ===================================================================== */}
      {/* Filter controls - WORKING CORRECTLY */}
      {/* ===================================================================== */}
      <div className="filter-controls">
        <button 
          className={filter === 'all' ? 'active' : ''}
          onClick={() => handleFilterChange('all')}
        >
          All Products
        </button>
        <button 
          className={filter === 'inStock' ? 'active' : ''}
          onClick={() => handleFilterChange('inStock')}
        >
          In Stock
        </button>
        <button 
          className={filter === 'outOfStock' ? 'active' : ''}
          onClick={() => handleFilterChange('outOfStock')}
        >
          Out of Stock
        </button>
      </div>

      {/* ===================================================================== */}
      {/* Add product button - WORKING CORRECTLY */}
      {/* ===================================================================== */}
      <button onClick={onAddProduct}>Add Random Product</button>

      {/* ===================================================================== */}
      {/* Products display - WORKING CORRECTLY (No data leaks fixed) */}
      {/* ===================================================================== */}
      <div className="products-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">
            <h3>{product.name}</h3>
            <p>Price: ${product.price}</p>
            <span className={`status ${product.inStock ? 'in-stock' : 'out-of-stock'}`}>
              {product.inStock ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;