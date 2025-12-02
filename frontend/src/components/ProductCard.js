import React from 'react';

const ProductCard = ({ product, onSell, onEdit, onDelete }) => {
  const isLowStock = product.stock < product.lowStockThreshold;

  return (
    <div className="product-card-modern">
      <div className="card-header">
        <div className="card-title-section">
          <h3 className="product-name">{product.name}</h3>
          <p className="product-category">{product.category}</p>
        </div>
        {isLowStock && <span className="badge badge-danger">Low Stock</span>}
      </div>

      <div className="card-body">
        <div className="price-display">
          <span className="price-label">Price</span>
          <span className="price-value">₹{product.price.toFixed(2)}</span>
        </div>

        <div className="stock-display">
          <span className="stock-label">Stock</span>
          <span className={`stock-value ${isLowStock ? 'low' : 'normal'}`}>{product.stock} units</span>
        </div>

        {product.description && (
          <p className="product-description">{product.description}</p>
        )}
      </div>

      <div className="card-actions">
        <button className="btn-primary" onClick={() => onSell(product._id)}>Sell</button>
        <button className="btn-danger" onClick={() => onDelete(product._id)}>Delete</button>
      </div>
    </div>
  );
};

export default ProductCard;
