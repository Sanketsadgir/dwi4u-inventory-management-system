import React, { useState, useEffect } from 'react';
import { productAPI } from '../api/api';
import ProductCard from '../components/ProductCard';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [sellModal, setSellModal] = useState({ show: false, productId: null, quantity: 1 });

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, [selectedCategory, searchTerm]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await productAPI.getAll(selectedCategory, searchTerm);
      setProducts(res.data);
    } catch (err) {
      setError('Failed to load products');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await productAPI.getCategories();
      setCategories(res.data);
    } catch (err) {
      console.error('Failed to load categories', err);
    }
  };

  const handleSell = async () => {
    try {
      await productAPI.sell(sellModal.productId, sellModal.quantity);
      setError('');
      alert('Product sold successfully!');
      setSellModal({ show: false, productId: null, quantity: 1 });
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to sell product');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;

    try {
      await productAPI.delete(id);
      alert('Product deleted successfully');
      fetchProducts();
    } catch (err) {
      setError('Failed to delete product');
    }
  };

  if (loading) return <div className="loading">Loading products...</div>;

  return (
    <div className="container">
      <h2>Products Catalog</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="search-filter">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {products.length > 0 ? (
        <div className="grid grid-3">
          {products.map(product => (
            <ProductCard
              key={product._id}
              product={product}
              onSell={(id) => setSellModal({ show: true, productId: id, quantity: 1 })}
              onDelete={handleDelete}
            />
          ))}
        </div>
      ) : (
        <p style={{ color: '#7f8c8d' }}>No products found</p>
      )}

      {sellModal.show && (
        <div className="modal active">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Sell Product</h3>
              <button className="modal-close" onClick={() => setSellModal({ show: false })}>×</button>
            </div>
            <div className="form-group">
              <label>Quantity to Sell</label>
              <input
                type="number"
                min="1"
                value={sellModal.quantity}
                onChange={(e) => setSellModal({ ...sellModal, quantity: parseInt(e.target.value) })}
              />
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button className="success" onClick={handleSell}>Confirm Sale</button>
              <button className="secondary" onClick={() => setSellModal({ show: false })}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;
