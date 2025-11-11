import { body } from 'express-validator';

export const addToCartValidation = [
  body('productId').isInt().withMessage('Product ID must be an integer'),
  body('quantity')
    .isInt({ min: 1 })
    .withMessage('Quantity must be at least 1'),
];

export const updateCartItemValidation = [
  body('quantity')
    .isInt({ min: 1 })
    .withMessage('Quantity must be at least 1'),
];
