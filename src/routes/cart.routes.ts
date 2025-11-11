import { Router } from 'express';
import { addToCart, getCart, updateCartItem, removeFromCart, clearCart, } from '../controllers/cart.controller';
import { authenticateToken } from '../middleware/auth';
import { addToCartValidation, updateCartItemValidation, } from '../dto/cart.dto';

const router = Router();

router.post('/', authenticateToken, addToCartValidation, addToCart);
router.get('/', authenticateToken, getCart);
router.put('/items/:itemId', authenticateToken, updateCartItemValidation, updateCartItem);
router.delete('/items/:itemId', authenticateToken, removeFromCart);
router.delete('/', authenticateToken, clearCart);

export default router;
