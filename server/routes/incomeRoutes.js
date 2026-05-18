import express from 'express';
import {
  createIncome, getIncomes, getMonthlyIncomes, updateIncome, deleteIncome,
} from '../controllers/incomeController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();
router.use(protect);
router.post('/', createIncome);
router.get('/', getIncomes);
router.get('/monthly', getMonthlyIncomes);
router.put('/:id', updateIncome);
router.delete('/:id', deleteIncome);
export default router;
