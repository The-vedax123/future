import express from 'express';
import { createSavedIdea, getSavedIdeas, deleteSavedIdea } from '../controllers/savedIdeaController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();
router.use(protect);
router.post('/', createSavedIdea);
router.get('/', getSavedIdeas);
router.delete('/:id', deleteSavedIdea);
export default router;
