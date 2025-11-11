import { body } from 'express-validator';

export const createCategoryValidation = [
  body('name').notEmpty().withMessage('Category name is required'),
  body('description').optional().isString(),
];

export const updateCategoryValidation = [
  body('name').optional().notEmpty().withMessage('Category name cannot be empty'),
  body('description').optional().isString(),
];
