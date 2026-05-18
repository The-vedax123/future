import express from 'express';
import {
  createSavingsGoal, getSavingsGoals, updateSavingsGoal, deleteSavingsGoal,
} from '../controllers/savingsGoalController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();
router.use(protect);
router.post('/', createSavingsGoal);
router.get('/', getSavingsGoals);
router.put('/:id', updateSavingsGoal);
router.delete('/:id', deleteSavingsGoal);
export default router;
