"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const order_controller_1 = require("../controllers/order.controller");
const router = (0, express_1.Router)();
// POST /order - Create new order
router.post('/', order_controller_1.createOrder);
// GET /order/:id - Get order by ID
router.get('/:id', order_controller_1.getOrderById);
// GET /order - Get all orders (optional endpoint)
router.get('/', order_controller_1.getAllOrders);
// PUT /order/:id/status - Update order status
router.put('/:id/status', order_controller_1.updateOrderStatus);
exports.default = router;
