import { Router } from 'express';
import {
  createOrder,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
} from '../controllers/order.controller';

const router = Router();

// POST /order - Create new order
router.post('/', createOrder);

// GET /order/:id - Get order by ID
router.get('/:id', getOrderById);

// GET /order - Get all orders (optional endpoint)
router.get('/', getAllOrders);

// PUT /order/:id/status - Update order status
router.put('/:id/status', updateOrderStatus);

export default router;
