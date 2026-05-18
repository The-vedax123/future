import express from 'express';
import { getUsers, getUserById, updateUser, deleteUser, getAdminStats } from '../controllers/userController.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();
router.get('/stats', protect, admin, getAdminStats);
router.get('/', protect, admin, getUsers);
router.get('/:id', protect, getUserById);
router.put('/:id', protect, updateUser);
router.delete('/:id', protect, admin, deleteUser);
export default router;
