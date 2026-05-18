import express from 'express';
import {
  createLearning, getLearning, getLearningById, updateLearning, deleteLearning,
} from '../controllers/learningController.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();
router.get('/', getLearning);
router.get('/:id', getLearningById);
router.post('/', protect, admin, createLearning);
router.put('/:id', protect, admin, updateLearning);
router.delete('/:id', protect, admin, deleteLearning);
export default router;
