import { Router } from 'express';
import { likeProduct, unlikeProduct, getUserLikes, } from '../controllers/likes.controller';
import { authenticateToken } from '../middleware/auth';

const router = Router();

router.post('/products/:productId', authenticateToken, likeProduct);
router.delete('/products/:productId', authenticateToken, unlikeProduct);
router.get('/', authenticateToken, getUserLikes);

export default router;
