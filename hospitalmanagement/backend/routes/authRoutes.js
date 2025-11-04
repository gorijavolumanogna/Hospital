// ✅ Corrected routes/authRoutes.js
import express from 'express';
import authController from '../controllers/authController.js';

const router = express.Router();

// ✅ DO NOT add /api here
router.post('/register/user', authController.registerUser);
router.post('/register/doctor', authController.registerDoctor);
router.post('/register/admin', authController.registerAdmin);

router.post('/login/user', authController.loginUser);
router.post('/login/doctor', authController.loginDoctor);
router.post('/login/admin', authController.loginAdmin);

export default router;


