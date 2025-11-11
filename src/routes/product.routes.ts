import { Router } from 'express';
import { createProduct, getAllProducts, getProductById, updateProduct, deleteProduct, } from '../controllers/product.controller';
import { authenticateToken } from '../middleware/auth';
import { upload } from '../middleware/upload';
import { createProductValidation, updateProductValidation, } from '../dto/product.dto';

const router = Router();

router.post('/', authenticateToken, upload.single('image'), createProductValidation, createProduct);
router.get('/', authenticateToken, getAllProducts);
router.get('/:id', authenticateToken, getProductById);
router.put('/:id', authenticateToken, upload.single('image'), updateProductValidation, updateProduct);
router.delete('/:id', authenticateToken, deleteProduct);

export default router;
