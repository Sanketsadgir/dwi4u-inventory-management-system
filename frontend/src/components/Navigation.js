import React from 'react';
import { Link } from 'react-router-dom';

const Navigation = () => {
  return (
    <nav>
      <div className="nav-content">
        <h1>📦 DWI4U Inventory Management System</h1>
        <ul>
          <li><Link to="/">Dashboard</Link></li>
          <li><Link to="/products">Products</Link></li>
          <li><Link to="/admin">Admin</Link></li>
          <li><Link to="/sales-report">Sales Report</Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;
