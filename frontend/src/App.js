import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Admin from './pages/Admin';
import SalesReport from './pages/SalesReport';
import './styles/styles.css';

function App() {
  return (
    <Router>
      <Navigation />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/products" element={<Products />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/sales-report" element={<SalesReport />} />
      </Routes>
    </Router>
  );
}

export default App;
