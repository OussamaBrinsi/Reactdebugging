import React, { useState } from 'react';
import UserProfile from './components/UserProfile';
import ProductList from './components/ProductList';
import './App.css';

function App() {
  // ===========================================================================
  // STATE MANAGEMENT - PROPERLY INITIALIZED
  // ===========================================================================
  
  // Users state with correct initial data
  const [users, setUsers] = useState([
    { id: 1, name: 'Brinsi Oussama', email: 'brinsioussama@example.com', active: true },
    { id: 2, name: 'Brinsi Yassin', email: 'brinsiyassin@example.com', active: false }
  ]);

  // Products state with FIXED prices (Laptop was 000, now 999)
  const [products, setProducts] = useState([
    { id: 1, name: 'Laptop', price: 999, inStock: true },    // ✅ FIXED: Price was 000
    { id: 2, name: 'Mouse', price: 25, inStock: false },
    { id: 3, name: 'Keyboard', price: 75, inStock: true }
  ]);

  // ===========================================================================
  // FIXED: toggleUserStatus - PROPER IMMUTABLE STATE UPDATE
  // ===========================================================================
  // 🐛 BUG BEFORE: Direct state mutation - user.active = !user.active
  // ✅ FIX AFTER: Using map() to create new array with updated objects
  // ===========================================================================
  const toggleUserStatus = (userId) => {
    const updatedUsers = users.map(user => 
      user.id === userId ? { ...user, active: !user.active } : user
    );
    setUsers(updatedUsers);
  };

  // ===========================================================================
  // FIXED: addProduct - BETTER ID GENERATION
  // ===========================================================================
  // 🐛 BUG BEFORE: id: products.length + 1 (caused duplicate IDs after deletions)
  // ✅ FIX AFTER: Math.max to get highest existing ID + 1 (guarantees unique IDs)
  // ===========================================================================
  const addProduct = () => {
    const newId = Math.max(0, ...products.map(p => p.id)) + 1;
    const newProduct = {
      id: newId,
      name: `Product ${newId}`,
      price: Math.floor(Math.random() * 100) + 10,
      inStock: true
    };
    setProducts([...products, newProduct]);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>React Debugging Demo</h1>
      </header>
      <main>
        {/* ===================================================================== */}
        {/* UserProfile component - PROPS PASSED CORRECTLY */}
        {/* ===================================================================== */}
        <UserProfile 
          users={users} 
          onToggleStatus={toggleUserStatus}
          title="User Management"
        />
        
        {/* ===================================================================== */}
        {/* ProductList component - PROPS PASSED CORRECTLY */}
        {/* ===================================================================== */}
        <ProductList 
          products={products}
          onAddProduct={addProduct}
        />
      </main>
    </div>
  );
}

export default App;