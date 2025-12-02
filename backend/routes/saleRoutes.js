const express = require('express');
const router = express.Router();
const saleController = require('../controllers/saleController');

router.get('/', saleController.getSales);
router.get('/report', saleController.getSalesReport);
router.get('/stats', saleController.getSalesStats);
router.post('/date-range', saleController.getSalesByDateRange);

module.exports = router;
