import express from 'express';
import {
  createProfitCalculation, getProfitCalculations, getProfitCalculationById, deleteProfitCalculation, previewProfit,
} from '../controllers/profitController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();
router.use(protect);
router.post('/preview', previewProfit);
router.post('/', createProfitCalculation);
router.get('/', getProfitCalculations);
router.get('/:id', getProfitCalculationById);
router.delete('/:id', deleteProfitCalculation);
export default router;
