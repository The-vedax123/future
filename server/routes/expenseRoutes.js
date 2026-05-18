import express from 'express';
import {
  createExpense, getExpenses, getMonthlyExpenses, getExpenseCategories, updateExpense, deleteExpense,
} from '../controllers/expenseController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();
router.use(protect);
router.post('/', createExpense);
router.get('/', getExpenses);
router.get('/monthly', getMonthlyExpenses);
router.get('/categories', getExpenseCategories);
router.put('/:id', updateExpense);
router.delete('/:id', deleteExpense);
export default router;
