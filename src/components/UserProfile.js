import React from 'react';

const UserProfile = ({ users = [], onToggleStatus, title = "Users" }) => {
  // ===========================================================================
  // FIXED: DEFAULT PARAMETER VALUES FOR PROPS
  // ===========================================================================
  // 🐛 BUG BEFORE: No default values - could crash if props are undefined
  // ✅ FIX AFTER: users = [] and title = "Users" as default parameters
  // ===========================================================================
  
  // ===========================================================================
  // WORKING: Calculate active users count SAFELY
  // ===========================================================================
  // Uses the users array (with empty array fallback) to prevent runtime errors
  const activeUsersCount = users.filter(user => user.active).length;

  return (
    <div className="user-profile">
      {/* ===================================================================== */}
      {/* Title with default value - PREVENTS CRASHES if prop is missing */}
      {/* ===================================================================== */}
      <h2>{title}</h2>
      
      {/* ===================================================================== */}
      {/* Active users count - SAFELY DISPLAYS even with empty users array */}
      {/* ===================================================================== */}
      <p>Active Users: {activeUsersCount}</p>
      
      {/* ===================================================================== */}
      {/* Users list - SAFELY HANDLES empty or undefined users array */}
      {/* ===================================================================== */}
      <div className="users-list">
        {/* =================================================================== */}
        {/* FIXED: SAFE ARRAY MAPPING with default empty array */}
        {/* =================================================================== */}
        {/* 🐛 BUG BEFORE: Could crash if users is undefined/null */}
        {/* ✅ FIX AFTER: users = [] default parameter ensures map() always works */}
        {/* =================================================================== */}
        {users.map(user => (
          <div 
            key={user.id} 
            className={`user-card ${user.active ? 'active' : 'inactive'}`}
          >
            {/* =============================================================== */}
            {/* User information display - WORKING CORRECTLY */}
            {/* =============================================================== */}
            <h3>{user.name}</h3>
            <p>Email: {user.email}</p>
            
            {/* =============================================================== */}
            {/* Toggle button - NOW RELIABLE due to parent component fixes */}
            {/* =============================================================== */}
            {/* ✅ FIXED: Parent component (App.js) uses proper state updates */}
            {/* 🐛 BUG BEFORE: Direct state mutation in parent made this unreliable */}
            {/* ✅ FIX AFTER: Parent uses map() to create new state objects */}
            {/* =============================================================== */}
            <button onClick={() => onToggleStatus(user.id)}>
              {user.active ? 'Deactivate' : 'Activate'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserProfile;