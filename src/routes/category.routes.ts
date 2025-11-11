import { Router } from 'express';
import { createCategory, getAllCategories, getCategoryById, updateCategory, deleteCategory, } from '../controllers/category.controller';
import { authenticateToken } from '../middleware/auth';
import { createCategoryValidation, updateCategoryValidation } from '../dto/category.dto';

const router = Router();

router.post('/', authenticateToken, createCategoryValidation, createCategory);
router.get('/', authenticateToken, getAllCategories);
router.get('/:id', authenticateToken, getCategoryById);
router.put('/:id', authenticateToken, updateCategoryValidation, updateCategory);
router.delete('/:id', authenticateToken, deleteCategory);

export default router;
