import React, { useState, useEffect } from 'react';
import { productAPI, saleAPI } from '../api/api';
import ProductCard from '../components/ProductCard';

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [stats, setStats] = useState(null);
  const [lowStockProducts, setLowStockProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [productsRes, statsRes, lowStockRes] = await Promise.all([
        productAPI.getAll(),
        saleAPI.getStats(),
        productAPI.getLowStock()
      ]);
      setProducts(productsRes.data);
      setStats(statsRes.data);
      setLowStockProducts(lowStockRes.data);
    } catch (err) {
      setError('Failed to load dashboard data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading dashboard...</div>;

  return (
    <div className="container">
      <h2>Dashboard</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      {stats && (
        <div className="stats-container">
          <div className="stat-card" style={{ borderLeftColor: '#3498db' }}>
            <h4>Total Sales</h4>
            <div className="value">₹{stats.totalSales.toFixed(2)}</div>
          </div>
          <div className="stat-card" style={{ borderLeftColor: '#27ae60' }}>
            <h4>Total Products</h4>
            <div className="value">{stats.totalProducts}</div>
          </div>
          <div className="stat-card" style={{ borderLeftColor: '#f39c12' }}>
            <h4>Total Transactions</h4>
            <div className="value">{stats.totalTransactions}</div>
          </div>
          <div className="stat-card" style={{ borderLeftColor: '#e74c3c' }}>
            <h4>Avg Transaction</h4>
            <div className="value">₹{stats.averageTransactionValue.toFixed(2)}</div>
          </div>
        </div>
      )}

      {lowStockProducts.length > 0 && (
        <div className="alert alert-warning" style={{ marginBottom: '2rem' }}>
          <strong>⚠️ Low Stock Alert:</strong> {lowStockProducts.length} product(s) have low stock levels
        </div>
      )}

      <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Low Stock Products</h3>
      {lowStockProducts.length > 0 ? (
        <div className="grid grid-3">
          {lowStockProducts.map(product => (
            <ProductCard
              key={product._id}
              product={product}
              onSell={() => window.location.href = '/products'}
              onEdit={() => window.location.href = '/admin'}
              onDelete={() => window.location.href = '/products'}
            />
          ))}
        </div>
      ) : (
        <p style={{ color: '#7f8c8d' }}>All products have sufficient stock</p>
      )}
    </div>
  );
};

export default Dashboard;
