import express from 'express';
import {
  createInvestmentOption, getInvestmentOptions, getInvestmentOptionById, recommendInvestmentOptions,
  updateInvestmentOption, deleteInvestmentOption,
} from '../controllers/investmentOptionController.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();
router.get('/', getInvestmentOptions);
router.get('/:id', getInvestmentOptionById);
router.post('/recommend', protect, recommendInvestmentOptions);
router.post('/', protect, admin, createInvestmentOption);
router.put('/:id', protect, admin, updateInvestmentOption);
router.delete('/:id', protect, admin, deleteInvestmentOption);
export default router;
