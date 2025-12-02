import React, { useState, useEffect } from 'react';
import { saleAPI } from '../api/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const SalesReport = () => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [dateRange, setDateRange] = useState({ startDate: '', endDate: '' });
  const [showDateFilter, setShowDateFilter] = useState(false);

  useEffect(() => {
    fetchReport();
  }, []);

  const fetchReport = async () => {
    try {
      setLoading(true);
      const res = await saleAPI.getReport();
      setReport(res.data);
    } catch (err) {
      setError('Failed to load sales report');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDateFilter = async (e) => {
    e.preventDefault();
    if (!dateRange.startDate || !dateRange.endDate) {
      setError('Please select both start and end dates');
      return;
    }

    try {
      setLoading(true);
      const res = await saleAPI.getByDateRange(dateRange.startDate, dateRange.endDate);
      setReport({
        totalSales: res.data.totalSales,
        totalTransactions: res.data.transactionCount,
        bestSellingProducts: [],
        allSales: res.data.sales
      });
      setShowDateFilter(false);
    } catch (err) {
      setError('Failed to load filtered report');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading sales report...</div>;

  const COLORS = ['#3498db', '#2ecc71', '#f39c12', '#e74c3c', '#9b59b6', '#1abc9c', '#34495e', '#e67e22', '#95a5a6', '#d35400'];

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Sales Report</h2>
        <button onClick={() => setShowDateFilter(!showDateFilter)}>
          {showDateFilter ? 'Hide Filter' : 'Filter by Date'}
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {showDateFilter && (
        <form onSubmit={handleDateFilter} style={{ marginBottom: '2rem', background: 'white', padding: '1rem', borderRadius: '8px' }}>
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
            <div className="form-group" style={{ flex: 1 }}>
              <label>Start Date</label>
              <input
                type="date"
                value={dateRange.startDate}
                onChange={(e) => setDateRange({ ...dateRange, startDate: e.target.value })}
              />
            </div>
            <div className="form-group" style={{ flex: 1 }}>
              <label>End Date</label>
              <input
                type="date"
                value={dateRange.endDate}
                onChange={(e) => setDateRange({ ...dateRange, endDate: e.target.value })}
              />
            </div>
          </div>
          <button type="submit" className="success">Apply Filter</button>
        </form>
      )}

      {report && (
        <>
          <div className="stats-container">
            <div className="stat-card" style={{ borderLeftColor: '#3498db' }}>
              <h4>Total Sales</h4>
              <div className="value">₹{report.totalSales.toFixed(2)}</div>
            </div>
            <div className="stat-card" style={{ borderLeftColor: '#2ecc71' }}>
              <h4>Total Transactions</h4>
              <div className="value">{report.totalTransactions}</div>
            </div>
            <div className="stat-card" style={{ borderLeftColor: '#f39c12' }}>
              <h4>Avg Transaction</h4>
              <div className="value">
                ₹{(report.totalSales / report.totalTransactions).toFixed(2)}
              </div>
            </div>
          </div>

          {report.bestSellingProducts && report.bestSellingProducts.length > 0 && (
            <div className="chart-container">
              <h3>Top 10 Best-Selling Products</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={report.bestSellingProducts}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="productName" angle={-45} textAnchor="end" height={100} />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="totalQuantity" fill="#3498db" name="Quantity Sold" />
                  <Bar dataKey="totalAmount" fill="#2ecc71" name="Amount Sold" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {report.bestSellingProducts && report.bestSellingProducts.length > 0 && (
            <div className="chart-container">
              <h3>Sales Distribution by Product</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={report.bestSellingProducts}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ productName, totalAmount }) => `${productName}: ₹${totalAmount.toFixed(0)}`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="totalAmount"
                  >
                    {report.bestSellingProducts.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}

          <div className="card">
            <h3>Recent Transactions</h3>
            {report.allSales && report.allSales.length > 0 ? (
              <table>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Quantity</th>
                    <th>Unit Price</th>
                    <th>Total</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {report.allSales.slice(0, 20).map(sale => (
                  <tr key={sale._id}>
                    <td>{sale.productId?.name || 'Unknown'}</td>
                    <td>{sale.quantity}</td>
                    <td>₹{sale.unitPrice.toFixed(2)}</td>
                    <td>₹{sale.totalPrice.toFixed(2)}</td>
                      <td>{new Date(sale.saleDate).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p>No sales yet</p>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default SalesReport;
