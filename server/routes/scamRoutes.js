import express from 'express';
import {
  createScamCheck, getScamChecks, getScamCheckById, deleteScamCheck, analyzeScam,
} from '../controllers/scamController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();
router.post('/analyze', protect, analyzeScam);
router.use(protect);
router.post('/', createScamCheck);
router.get('/', getScamChecks);
router.get('/:id', getScamCheckById);
router.delete('/:id', deleteScamCheck);
export default router;
