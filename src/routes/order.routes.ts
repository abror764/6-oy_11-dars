import { Router } from 'express';
import { createOrder, getUserOrders, getOrderById, } from '../controllers/order.controller';
import { authenticateToken } from '../middleware/auth';
import { createOrderValidation } from '../dto/order.dto';

const router = Router();

router.post('/', authenticateToken, createOrderValidation, createOrder);
router.get('/', authenticateToken, getUserOrders);
router.get('/:id', authenticateToken, getOrderById);

export default router;
