import SavedIdea from '../models/SavedIdea.js';
import BusinessIdea from '../models/BusinessIdea.js';
import InvestmentOption from '../models/InvestmentOption.js';
import LearningContent from '../models/LearningContent.js';

export const createSavedIdea = async (req, res) => {
  try {
    const { ideaType, ideaId } = req.body;
    if (!ideaType || !ideaId) {
      return res.status(400).json({ message: 'ideaType and ideaId are required' });
    }
    const existing = await SavedIdea.findOne({
      userId: req.user._id,
      ideaType,
      ideaId,
    });
    if (existing) return res.status(400).json({ message: 'Already saved' });

    const saved = await SavedIdea.create({
      userId: req.user._id,
      ideaType,
      ideaId,
    });
    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getSavedIdeas = async (req, res) => {
  try {
    const saved = await SavedIdea.find({ userId: req.user._id }).sort({ createdAt: -1 });
    const enriched = await Promise.all(
      saved.map(async (item) => {
        let details = null;
        if (item.ideaType === 'business') details = await BusinessIdea.findById(item.ideaId);
        else if (item.ideaType === 'investment') details = await InvestmentOption.findById(item.ideaId);
        else if (item.ideaType === 'learning') details = await LearningContent.findById(item.ideaId);
        return { ...item.toObject(), details };
      })
    );
    res.json(enriched.filter((i) => i.details));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteSavedIdea = async (req, res) => {
  try {
    const saved = await SavedIdea.findOne({ _id: req.params.id, userId: req.user._id });
    if (!saved) return res.status(404).json({ message: 'Saved idea not found' });
    await saved.deleteOne();
    res.json({ message: 'Removed from saved' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
