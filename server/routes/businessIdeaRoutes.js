import express from 'express';
import {
  createBusinessIdea, getBusinessIdeas, getBusinessIdeaById, recommendBusinessIdeas,
  updateBusinessIdea, deleteBusinessIdea,
} from '../controllers/businessIdeaController.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();
router.get('/', getBusinessIdeas);
router.get('/:id', getBusinessIdeaById);
router.post('/recommend', protect, recommendBusinessIdeas);
router.post('/', protect, admin, createBusinessIdea);
router.put('/:id', protect, admin, updateBusinessIdea);
router.delete('/:id', protect, admin, deleteBusinessIdea);
export default router;
