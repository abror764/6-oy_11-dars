import { Router } from 'express';
import { register, login, refreshToken, logout, } from '../controllers/auth.controller';
import { registerValidation, loginValidation } from '../dto/auth.dto';

const router = Router();

router.post('/register', registerValidation, register);
router.post('/login', loginValidation, login);
router.post('/refresh', refreshToken);
router.post('/logout', logout);

export default router;
