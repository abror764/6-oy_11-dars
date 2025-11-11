import { body } from 'express-validator';

export const createOrderValidation = [
  body('paymentInfo').isObject().withMessage('Payment information is required'),
  body('paymentInfo.firstName')
    .notEmpty()
    .withMessage('First name is required'),
  body('paymentInfo.streetAddress')
    .notEmpty()
    .withMessage('Street address is required'),
  body('paymentInfo.townCity').notEmpty().withMessage('Town/City is required'),
  body('paymentInfo.phoneNumber')
    .notEmpty()
    .withMessage('Phone number is required'),
  body('paymentInfo.emailAddress')
    .isEmail()
    .withMessage('Valid email address is required'),
  body('paymentInfo.paymentMethod')
    .notEmpty()
    .withMessage('Payment method is required'),
];
