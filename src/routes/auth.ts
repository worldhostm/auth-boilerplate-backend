import { Router } from 'express';
import { register, login, refreshToken } from '../controllers/authController';
import { registerValidation, loginValidation } from '../middleware/validation';

const router = Router();

router.post('/register', registerValidation, register);
router.post('/login', loginValidation, login);
router.post('/refresh-token', refreshToken);

export default router;