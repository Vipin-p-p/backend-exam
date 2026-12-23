const express = require('express')
const orderController = require('../controllers/orderController')
const router = new express.Router()


// Create Order
router.post('/create-order', orderController.createOrderController)

// Get All Orders
router.get('/all-orders', orderController.getAllOrdersController)

// Get Order By ID
router.get('/order/:id', orderController.getOrderByIdController)

// Update Order Status
router.patch('/update-status/:id', orderController.updateOrderStatusController)

// Delete Order
router.delete('/delete-order/:id', orderController.deleteOrderController)

// Order Aggregation
router.get('/order-summary', orderController.orderAggregationController)

module.exports = router