import { Router } from 'express';
import { 
  getProfile, 
  updateProfile, 
  changePassword, 
  deactivateAccount 
} from '../controllers/userController';
import { authenticateToken } from '../middleware/auth';
import { 
  updateProfileValidation, 
  changePasswordValidation 
} from '../middleware/validation';

const router = Router();

router.use(authenticateToken);

router.get('/profile', getProfile);
router.put('/profile', updateProfileValidation, updateProfile);
router.put('/change-password', changePasswordValidation, changePassword);
router.delete('/deactivate', deactivateAccount);

export default router;