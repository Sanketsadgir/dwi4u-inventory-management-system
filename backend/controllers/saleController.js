const Sale = require('../models/Sale');
const Product = require('../models/Product');

exports.getSales = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    let filter = {};

    if (startDate || endDate) {
      filter.saleDate = {};
      if (startDate) {
        filter.saleDate.$gte = new Date(startDate);
      }
      if (endDate) {
        filter.saleDate.$lte = new Date(endDate);
      }
    }

    const sales = await Sale.find(filter).populate('productId').sort({ saleDate: -1 });
    res.json(sales);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getSalesReport = async (req, res) => {
  try {
    const sales = await Sale.find().populate('productId');

    const totalSales = sales.reduce((sum, sale) => sum + sale.totalPrice, 0);

    const productSales = {};
    sales.forEach(sale => {
      if (!productSales[sale.productId._id]) {
        productSales[sale.productId._id] = {
          productId: sale.productId._id,
          productName: sale.productId.name,
          totalQuantity: 0,
          totalAmount: 0
        };
      }
      productSales[sale.productId._id].totalQuantity += sale.quantity;
      productSales[sale.productId._id].totalAmount += sale.totalPrice;
    });

    const bestSellingProducts = Object.values(productSales)
      .sort((a, b) => b.totalQuantity - a.totalQuantity)
      .slice(0, 10);

    res.json({
      totalSales,
      totalTransactions: sales.length,
      bestSellingProducts,
      allSales: sales
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getSalesByDateRange = async (req, res) => {
  try {
    const { startDate, endDate } = req.body;

    if (!startDate || !endDate) {
      return res.status(400).json({ error: 'Start date and end date are required' });
    }

    const sales = await Sale.find({
      saleDate: {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      }
    }).populate('productId');

    const totalSales = sales.reduce((sum, sale) => sum + sale.totalPrice, 0);

    res.json({
      totalSales,
      transactionCount: sales.length,
      sales
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getSalesStats = async (req, res) => {
  try {
    const sales = await Sale.find().populate('productId');

    const stats = {
      totalSales: sales.reduce((sum, sale) => sum + sale.totalPrice, 0),
      totalProducts: new Set(sales.map(s => s.productId._id.toString())).size,
      totalTransactions: sales.length,
      averageTransactionValue: sales.length > 0 ? sales.reduce((sum, sale) => sum + sale.totalPrice, 0) / sales.length : 0
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
